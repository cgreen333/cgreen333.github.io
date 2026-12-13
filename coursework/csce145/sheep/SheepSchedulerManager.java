//ceily green
import java.util.*;
import java.io.*;
public class SheepSchedulerManager {
	public static final String DELIM = "\t";

	public static void main(String[] args) {

		boolean play = true;
		while(play){
			SheepScheduler sSched= new SheepScheduler();
			int timeCount =0;
			int count =0;//count to find how many sheep are in file
			System.out.println("Enter a sheep file");
			Scanner k = new Scanner(System.in);
			String fileName = k.next();
			try {//find amount of lines/sheep in file
				Scanner scanner = new Scanner(new File(fileName));
				while(scanner.hasNextLine()) {
					scanner.nextLine();
					count++;
				}
			}
			catch(Exception e) {
				e.printStackTrace();
			}
			Sheep[] sheepArray=new Sheep[count];//create sheep array of size of amount of lines in file
			try {
				//populate sheepArray from same file
				Scanner scanner = new Scanner(new File(fileName));
				int currIndex=0;//marker of current sheep at index
				while(scanner.hasNextLine()) {
					String fileLine=scanner.nextLine();
					String[] splitLine=fileLine.split(DELIM);
					//validation
					if(splitLine.length!=3)
						continue;
					//name
					String sName=splitLine[0];
					//sheep shear time
					int sST=Integer.parseInt(splitLine[1]);
					//sheep arrival time
					int sAT=Integer.parseInt(splitLine[2]);
					//populate array
					sheepArray[currIndex]=new Sheep(sName,sST,sAT);
					currIndex++;//move index up 1
				}
			}
			catch(Exception e) {
				e.printStackTrace();
			}
		
			//now, must sort the sheepArray by arrival time to not skip any sheep
			for(int i=1;i<sheepArray.length;i++) {
				Sheep s=sheepArray[i];
				int j=i-1;
				//insertion sort
				while(j>=0&&sheepArray[j].getArrTime()>s.getArrTime()) {
					sheepArray[j+1]=sheepArray[j];
					j--;
				}
				sheepArray[j+1]=s;
			}
			
			//now sheep are all sorted by arrival time
			int currSheep=0;
			boolean stillSheep=true;
			while(stillSheep) { //there are still sheep in the heap
				//check for arrivals at timeCount and print
				while(currSheep<sheepArray.length&&sheepArray[currSheep].getArrTime()<=timeCount) {
					//while the currsheep index is < sheeparray length and the current sheep arrival time is <= time
					sSched.addSheep(sheepArray[currSheep]);//add the sheep that has arrived into the heap	
					currSheep++;
				}
				if(sSched.isDone()) {//if heap is empty
					stillSheep=false;
				}
				sSched.advanceOneMinute();//advance one min
				timeCount++;//move time by 1
			}
				//no more sheep, print schedule
				System.out.println("Schedule from the file: ");
				for(int i=0;i<sSched.getCompletedCount();i++) {//use completed count as length of array
					Sheep sheep = sSched.getCompletedSheep()[i];//print completedsheep from sheepscheduler
					System.out.println(sheep);
				}
				System.out.println("Would you like to go again? Enter yes or no");
				if(k.next().toLowerCase().equals("no")) {
					System.out.println("Bye");
					play=false;
				}
			
			
		}
		
		
	}

}
