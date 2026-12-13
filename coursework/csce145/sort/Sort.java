//ceily green

import java.util.Scanner;
public class Sort {

	public static void main(String[] args) {
		//play again boolean
		boolean play = true;
		while(play) {
			//creates data structure
			GenLL<String> array = new GenLL<String>();
			
			int count=0;
			//quit check
			boolean quit= false;
			System.out.println("Enter any number of strings and it will be sorted by SORT's. Once done, enter 'quit'");
			Scanner k = new Scanner(System.in);
			
			while(!quit) {
				String line = k.nextLine().toLowerCase();
				if(line.equals("quit")) {
					quit=true;
				}
				else {
					array.add(line);
				}
			}
			array.reset();
			//create string[] for lines from LL
			String[] lines = new String[array.getSize()];
			for(int i=0;i<lines.length;i++) {
				lines[i] = array.getCurrent();
				array.gotoNext();
			}
			array.reset();
			
			int[] sortAmt = new int[array.getSize()];
			//finds amount of sort in each line
			for(int i=0; i<sortAmt.length;i++) {
				String currLine = array.getCurrent();
				int countSort=0;
				int index=0;
				//while there are "sorts", will return 0 instead of -1
				while ((index = currLine.indexOf("sort", index)) != -1) {
					//count increases
			        countSort++;      
			        //index increases by 4 since sort = 4 chars
			        index += 4;       
			    }
				
				//count stored into i for sortAmt
				sortAmt[i]=countSort;
				array.gotoNext();
				
			}
			
			
			System.out.println("sorting....");
			mergeSort(sortAmt,lines);
			for(int i =0;i<lines.length;i++) {
				System.out.println(lines[i]);
			}
			System.out.println("Would you like to sort more? Enter no to quit");
			if(k.nextLine().toLowerCase().equals("no")) {
				System.out.println("Bye....");
				play=false;
			}
						
		}
	}

	//O(lg(N)
	//mergesort with implemented String[] so it can sort string[]
		public static void mergeSort(int[] a, String[] s) {
			int size=a.length;
			if(size<2)//reaches single numeric elements
				return;
			int mid = size/2;
			int leftSize=mid;
			int rightSize=size-mid;
			int[] left = new int[leftSize];
			int[] right = new int[rightSize];
			String[] leftS = new String[leftSize];
		    String[] rightS = new String[rightSize];
			for(int i=0; i<mid;i++) {
				left[i]=a[i];
				leftS[i] = s[i];
			}
			for(int i=mid;i<size;i++) {
				right[i-mid]=a[i]; //i-mid avoids out of bound exception
		        rightS[i-mid] = s[i];

			}
			mergeSort(left, leftS);
			mergeSort(right, rightS);
			merge(left,right,a,leftS,rightS,s);//merges them back together
		}
		
		
		public static void merge(int[] left,int[] right, int a[],String[] leftS, String[] rightS,String[] s) {
			int leftSize = left.length;
			int rightSize=right.length;
			int i=0;//left
			int j=0;//right
			int k=0;//merged array a
			
			while(i<leftSize && j<rightSize) {
				if(left[i]<=right[j]) {
					a[k]=left[i];
					s[k]=leftS[i];
					i++;
					k++;
				}
				else {
					//right is less
					a[k]=right[j];
					s[k]=rightS[j];
					j++;
					k++;
				}
			}
			while(i<leftSize) {
				a[k]=left[i];
				s[k]=leftS[i];
				i++;
				k++;
			}
			while(j<rightSize) {
				a[k]=right[j];
				s[k]=rightS[j];
				j++;
				k++;
			}
		}
	
}
