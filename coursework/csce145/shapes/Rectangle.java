//ceily green
public class Rectangle extends Shape{
double width;
double length;

	public Rectangle(double l, double w) {
		if(w<0)
			this.width=1;
		else
			this.width=w;
		if(l<0)
			this.length=1;
		else
			this.length=l;
		this.surfaceArea=l*w;
		this.type="rectangle";
	}
	
	public String toString() {
		return "Rectangle Length: "+this.length+" Width: "+this.width+" Area: "+this.surfaceArea;
	}
	//toFileString which puts it in correct format for its type
	public String toFileString() {
	    return "Rectangle\t" + width + "\t" + length;
	}
}
