//ceily green
public class Order implements Comparable<Order> {

	String customer;
	String foodOrder;
	int cookingTime;
	int arrivalTime;
	int cTLeft;
	//default constructor
	public Order() {
		this.customer="none";
		this.foodOrder="none";
		this.cookingTime=1;
		this.arrivalTime=1;
		this.cTLeft=this.cookingTime;
	}
	//paramterized
	public Order(String c, String fO, int cT, int aT) {
		if(c==null) 
			this.customer="none";
		else
			this.customer=c;
		if(fO==null)
			this.foodOrder="none";
		else
			this.foodOrder=fO;
		if(cT<0)
			this.cookingTime=1;
		else
			this.cookingTime=cT;
		if(aT<0)
			this.arrivalTime=1;
		else
			this.arrivalTime=aT;
		this.cTLeft=cookingTime;
	}
	
	
	//accessors and mutators
	public String getCustomer() {
		return customer;
	}
	public void setCustomer(String customer) {
		if(customer==null)
			this.customer="none";
		else
			this.customer = customer;
	}
	public String getFoodOrder() {
		return foodOrder;
	}
	public void setFoodOrder(String foodOrder) {
		if(foodOrder==null)
			this.foodOrder="none";
		else
			this.foodOrder = foodOrder;
	}
	public int getCookingTime() {
		return cookingTime;
	}
	public void setCookingTime(int cookingTime) {
		if(cookingTime<0)
			this.cookingTime=1;
		else
			this.cookingTime = cookingTime;
	}
	public int getArrivalTime() {
		return arrivalTime;
	}
	public void setArrTime(int arrTime) {
		if(arrTime<0)
			this.arrivalTime=1;
		else
			this.arrivalTime = arrTime;
	}
	public int getcTLeft() {
		return cTLeft;
	}
	public void setcTLeft(int cTLeft) {
		this.cTLeft = this.cookingTime;
	}
	
	//toString method
	public String toString() {
		return "Customer: "+this.customer+", Order: "+this.foodOrder+", Cooking Time Left: "+this.cTLeft;
	}
	
	public int compareTo(Order o) {
		if(this.cookingTime<o.cookingTime)//if this cooking time is less, it has priority
			return -1;
		else
			return 1;
	}
	
	public void cookForOneMinute() {
		this.cookingTime--;
	}
	
	public boolean isDone() {
		if(this.cookingTime==0)
			return true;
		else
			return false;
	}
}
