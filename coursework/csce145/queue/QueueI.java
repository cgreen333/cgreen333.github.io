//ceily green

//creates interface
public interface QueueI <T> {

	//different methods which need to be implemented in whatever class it is used 
	public void enqueue(T data);
	public T dequeue();
	public T peek();
	public void print();
	
	
}
