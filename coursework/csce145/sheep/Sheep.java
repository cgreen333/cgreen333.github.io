//ceily green
public class Sheep implements Comparable<Sheep>{

	String name;
	int arrTime;
	int shearTime;
	int sTLeft;
	
	//parameterized constructor
	public Sheep(String name, int sT, int aT) {
		if(name==null)
			this.name = "none";
		else
			this.name=name;
		if(sT<0)
			this.shearTime=1;
		else
			this.shearTime=sT;
		if(aT<0) 
			this.arrTime=1;
		else
			this.arrTime=aT;
		this.sTLeft=this.shearTime;
	}
	//getters and setters

	
	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public int getArrTime() {
		return arrTime;
	}

	public void setArrTime(int arrTime) {
		this.arrTime = arrTime;
	}

	public int getShearTime() {
		return shearTime;
	}

	public void setShearTime(int shearTime) {
		this.shearTime = shearTime;
	}
	
	
	//toString
	public String toString() {
		return this.name + " Shearing time: " +this.shearTime+" Arrival time: "+this.arrTime;
	}
	
	
	//compare to methods
	public int compareTo(Sheep s) {
		if(this.shearTime<s.shearTime)
			return -1;
		else if(this.shearTime>s.shearTime)
			return 1;
		else return compareToString(s);
			
	}
	public int compareToString(Sheep s) {
		return this.name.compareTo(s.name);
	}
}
