//ceily green
public abstract class Shape implements Comparable<Shape> {//abstract b/c other classes inherit from it, and i will not initialize it
double surfaceArea;
String type;
	
public abstract String toFileString();//abstract method that LinkedBST uses for filewriting for each node

	public double getSurfaceArea() {
		return surfaceArea;
	}
	
	public void setSurfaceArea(double surfaceArea) {
		this.surfaceArea = surfaceArea;
	}
	
	public String getType() {
		return type;
	}
	
	public void setType(String type) {
		this.type = type;
	}

	public int compareTo(Shape a) {
		if(a==null)
			return -1;
		if(this.surfaceArea>a.surfaceArea)
			return 1;
		else if(this.surfaceArea<a.surfaceArea)
			return -1;
		else //if neither > or <
			return compareToString(a);
	}
	
	protected int compareToString(Shape a) {
		return this.type.compareTo(a.type); 
	
	}
}
