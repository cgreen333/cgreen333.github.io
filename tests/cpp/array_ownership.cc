// Copyright 2026 Ceily Green portfolio verification tooling.
// Counts explicit array allocations during a coursework test driver.
#include <cstddef>
#include <cstdio>
#include <cstdlib>
#include <new>

namespace {
bool tracking = false;
int successful_allocations_before_failure = -1;
constexpr std::size_t kMaxTrackedArrays = 8192;
void* owned[kMaxTrackedArrays] = {};
std::size_t outstanding = 0;
}  // namespace

void* operator new[](std::size_t size) {
  if (tracking && successful_allocations_before_failure == 0) {
    throw std::bad_alloc();
  }
  void* pointer = std::malloc(size == 0 ? 1 : size);
  if (pointer == nullptr) {
    throw std::bad_alloc();
  }
  if (tracking) {
    if (successful_allocations_before_failure > 0) {
      --successful_allocations_before_failure;
    }
    for (std::size_t i = 0; i < kMaxTrackedArrays; ++i) {
      if (owned[i] == nullptr) {
        owned[i] = pointer;
        ++outstanding;
        return pointer;
      }
    }
    std::free(pointer);
    throw std::bad_alloc();
  }
  return pointer;
}

void operator delete[](void* pointer) noexcept {
  if (pointer != nullptr) {
    for (std::size_t i = 0; i < kMaxTrackedArrays; ++i) {
      if (owned[i] == pointer) {
        owned[i] = nullptr;
        --outstanding;
        break;
      }
    }
    std::free(pointer);
  }
}

void operator delete[](void* pointer, std::size_t) noexcept {
  operator delete[](pointer);
}

int CourseworkMain();

int main(int argc, char* argv[]) {
  const bool inject_failure = argc > 1;
  successful_allocations_before_failure = inject_failure ? std::atoi(argv[1]) : -1;
  bool caught = false;
  int result = 0;
  tracking = true;
  try {
    result = CourseworkMain();
  } catch (const std::bad_alloc&) {
    caught = true;
  }
  tracking = false;
  std::fprintf(stderr, "owned_arrays_remaining=%zu; failure_caught=%s\n",
               outstanding, caught ? "true" : "false");
  return outstanding != 0 || (inject_failure && !caught) ? 1 : result;
}
