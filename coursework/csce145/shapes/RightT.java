//ceily green
public class RightT extends Shape{
double base;
double height;
	
	public RightT(double b, double h) {
		if(b<0)
			this.base = 1;
		else
			this.base=b;
		if(h<0)
			this.height=1;
		else
			this.height=h;
		this.surfaceArea=(b*h)*.5;
		this.type = "right triangle";
	}
	
	public String toString() {
		return "Right Triangle Base: "+this.base+" Height: "+this.height+" Area: "+this.surfaceArea;
	}
	public String toFileString() {
		//toFileString which puts it in correct format for its type

	    return "Right Triangle\t" + base + "\t" + height;
	}
}
