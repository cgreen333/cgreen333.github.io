
//ceily green

public class Process {

	private String name;
	private double completionTime;
	
	//default const
	public Process() {
		this.name = "none";
		this.completionTime = 0.0;
		
	}
	//parameter const
	public Process(String aName, double aCT) {
		if(aName==null) {//validation
			this.name = "none";
		}
		this.name = aName;
		
		if(aCT<0) {//validation, if completiontime is set to be <0, invalid
			this.completionTime=0.0;
		}
		this.completionTime=aCT;
		
	}
	
	//accessors and mutators
	public String getName() {
		return name;
	}
	public void setName(String name) {
		if(name==null) {
			this.name = "none";
		}
		this.name = name;
	}
	public double getCompletionTime() {
		return completionTime;
	}
	public void setCompletionTime(double compTime) {
		if(compTime<0) {
			this.completionTime=0.0;
		}

		this.completionTime = compTime;
	}
	
	//toString
	public String toString() {
		return "Process name: " + name + " Completion Time: " + completionTime;
	}
	
	
	
	
	
	
	
}














