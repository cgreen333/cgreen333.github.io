//ceily green
public class OrderScheduler {

	MinHeap<Order> Orders= new MinHeap<Order>();
	Order currentOrder;
	int currMinute=0;
	int totalOrders=0;
	int sumWaitingTimes=0;
	
	public Order getCurrentOrder() {
		return currentOrder;//method for the schedulersimulator 
	}
	public void addOrder(Order o) {
		if(currentOrder==null) {//if there is no current order
			currentOrder=o;
			totalOrders++;
		}
		else {
			Orders.add(o);//if there is already a current order, add to heap
			totalOrders++;
		}
	}
	public void advanceOneMinute() {
		currMinute++;
		currentOrder.cTLeft--;//subtract one minute from the cooking time left
		if(currentOrder.cTLeft==0) {
			int waitTime=currMinute-currentOrder.arrivalTime;
			sumWaitingTimes+=waitTime;
			currentOrder=Orders.remove();//returns the smallest value in the heap by removing and removes the smallest
		}
	}
	public boolean isDone() {
		if(currentOrder==null)
			return true;
		else
			return false;
	}
	public double getAverageWaitingTime() {
		return (double)sumWaitingTimes/(double)totalOrders;//type cast the ints into doubles for correct average waiting time calculation
	}
}
