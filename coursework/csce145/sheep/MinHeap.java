//ceily green
public class MinHeap <T extends Comparable<T>>{
	protected T[] heap;
	protected int lastIndex;//first null element from the root
	public static final int DEF_SIZE=128;

	//default constructor
		public MinHeap() {
			init(DEF_SIZE);
		}
		public MinHeap(int size) {
			init(size);
		}
		//initializes 
		protected void init(int size) {
			if(size>=2)
				heap=(T[])(new Comparable[size]);
			else
				heap=(T[])(new Comparable[DEF_SIZE]);
		}
		
		//add method
		public void add(T aData) {
			if(heap[heap.length-1]!=null)
				return;//means heap is full
			heap[lastIndex]=aData;
			this.bubbleUp();//bubble up to fix heap
			lastIndex++;
		}
		protected void bubbleUp() {
			int currIndex=lastIndex;//currIndex is where new element has been added
			while(currIndex>0&&heap[(currIndex-1)/2].compareTo(heap[currIndex])>0) {//if currIndex is not at root and parent is still greater than currIndex
				//SWAP
				T temp = heap[(currIndex-1)/2];
				heap[(currIndex-1)/2]=heap[currIndex];
				heap[currIndex]=temp;
				currIndex=(currIndex-1)/2;
			}
		}
		//remove method
		public T remove() {
			if(lastIndex<=0)
				return null;//empty heap
			T ret = heap[0];//can only remove root value in heap
			heap[0]=heap[lastIndex-1];
			heap[lastIndex-1]=null;
			lastIndex--;
			//bubble down
			this.bubbleDown();
			return ret;
		}
		protected void bubbleDown() {
			int currIndex =0;
			while(currIndex*2+1<lastIndex) {
				int smallIndex=currIndex*2+1;//assume left child is smaller
				if(currIndex*2+2<lastIndex && heap[currIndex*2+1].compareTo(heap[currIndex*2+2])>0)
					smallIndex=currIndex*2+2;//then right child is actually smaller
				if(heap[currIndex].compareTo(heap[smallIndex])>0) {
					T temp = heap[currIndex];
					heap[currIndex]=heap[smallIndex];
					heap[smallIndex]=temp;
				}
				else
					break;
				currIndex=smallIndex;
			}
		}//method to find if lastindex is at 0
		public boolean isEmpty() {
		    return lastIndex <= 0;
		}
		
}
