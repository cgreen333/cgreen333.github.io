//ceily green
public class SheepScheduler {

	MinHeap<Sheep> sHeap = new MinHeap<Sheep>();
	Sheep currentSheep;
	Sheep[] completedSheep=new Sheep[100];
	int completedCount=0;
	int currTime=0;
	int sumTime=0;
	
	public Sheep getCurrentSheep() {
		return currentSheep;
	}
	
	public int getCompletedCount() {
		return completedCount;
	}
	public void addSheep(Sheep s) {
		if(currentSheep==null) {
			currentSheep=s;
		}
		else {
			sHeap.add(s);
		}
	}
	public Sheep[] getCompletedSheep() {
		return completedSheep;
	}
	public void advanceOneMinute() {
		currTime++;
		if(currentSheep==null)
			return;
		currentSheep.sTLeft--;//shear time minus one min
		if(currentSheep.sTLeft==0) {
			//if sheep is done being sheared
			//add to list of done sheep
			completedSheep[completedCount]=currentSheep;
			completedCount++;
			if(!sHeap.isEmpty())
				currentSheep=sHeap.remove();
			else
				currentSheep=null;
			
		}
	}
	public boolean isDone() {
		if(currentSheep==null&&sHeap.isEmpty())
			return true;
		else
			return false;
	}
	
}
