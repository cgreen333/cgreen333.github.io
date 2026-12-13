//ceily green
public class Fruit implements Comparable<Fruit> {

	double weight;
	String type;
	
	//default constructor
	public Fruit() {
		this.weight = 1.0;
		this.type = "apple";
	}
	
	//parameterized constructor
	public Fruit(String aType, double aWeight) {
		//type validation
		if(!aType.equals("apple")&&!aType.equals("banana")&&!aType.equals("orange")&&!aType.equals("kiwi")&&!aType.equals("tomato"))
			this.type = "apple";
		else
			this.type = aType;
		//weight validation
		if(aWeight>0)
			this.weight = aWeight;
		else
			this.weight = 1.0;
	}
	
	//weight accessor
	public double getWeight() {
		return this.weight;
	}
	//weight mutator
	public void setWeight(double weight) {
		if(weight>0)
			this.weight = weight;
		else
			this.weight = 1.0;
	}
	//type accessor
	public String getType() {
		return type;
	}
	//type mutator
	public void setType(String aType) {
		if(!aType.equals("apple")&&!aType.equals("banana")&&!aType.equals("orange")&&!aType.equals("kiwi")&&!aType.equals("tomato"))
			this.type = "apple";
		else
			this.type = aType;	
		}
	//toString method
	public String toString() {
		return "Type: " +this.type+" Weight: "+this.weight;
	}
	
	public int compareTo(Fruit f) {
		if(f==null)
			return -1;
		if(this.weight>f.weight)
			return 1;
		else if(this.weight<f.weight)
			return -1;
		else //if neither > or <
			return compareToString(f);
			
	}
	protected int compareToString(Fruit f) {
		
		return this.type.compareTo(f.type); 
		
			
	}
	
}
