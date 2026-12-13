//ceily green
public class Circle extends Shape {
	double radius;
	//para constructor 
	public Circle(double r) {
		if(r<0)
			this.radius=1.0;
		else
			this.radius=r;
		this.surfaceArea=(this.radius*this.radius)*Math.PI;
		this.type="circle";


	}
	public double getSurfaceArea() {
		return radius;
	}
	public void setRadius(double radius) {
		this.radius = radius;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	
	public String toString() {
		return "Circle Radius: " +this.radius+" Area: " + this.surfaceArea;
	}
	
	public String toFileString() {	//toFileString which puts it in correct format for its type
	    return "Circle\t" + radius;
	}
}
