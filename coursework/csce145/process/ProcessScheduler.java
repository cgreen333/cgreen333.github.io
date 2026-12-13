//ceily green
public class ProcessScheduler {

	//create processes LLQueue of type process
	public static LLQueue<Process> processes = new LLQueue<Process>();
	
	public static Process currentProc;
	
	//return currentproc
	public static Process getCurrentProcess() {
		return currentProc;
	}
	public static void addProcess(Process aProc) {
		if(currentProc==null)//if there is no currentproccess
			currentProc=aProc;//currentprocess is parameter
		//enqueue / add parameter to process LL
		processes.enqueue(aProc);
			
	}
	public static void runNextProcess() {
		//currentprocess is the dequeued process/next in list
		currentProc=processes.dequeue();
	}
	
	public static void cancelCurrentProcess() {
		
		currentProc=processes.peek(); //set currentproc to head value
		processes.dequeue();//remove head value from queue
		
	}
	//run print function
	public static void printProcessQueue() {
		processes.print();
	}
	
	
}