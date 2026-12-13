//Ceily Green

import java.io.*;
import java.util.Scanner;

public class FruitTreeTester {

	public static final String DELIM = "\t";
	
	public static void main(String[] args) {

		//creates LinkedBST for Fruit
		LinkedBST<Fruit> fBST = new LinkedBST<Fruit>();
		
		System.out.println("Enter file name");
		Scanner k = new Scanner(System.in);
		String fileName = k.next();
		try {
			Scanner scanner = new Scanner(new File(fileName));
			while(scanner.hasNextLine()) {
				String fileLine = scanner.nextLine().trim();
				
				String[] splitLine = fileLine.split(DELIM);
				
				//validate
				if(splitLine.length!=2)
					continue;
				
				//fType looks at first value of line
				String fType = splitLine[0].trim();
				//fSWeight looks at second value of line
				String fSWeight = splitLine[1].trim();
				//turn fType to lowercase
				fType=fType.toLowerCase();
				//parse String value of weight into double
				double fWeight = Double.parseDouble(fSWeight);

				
				//validate
				if((fType.equals("apple")||fType.equals("banana")||fType.equals("orange")||fType.equals("kiwi")||fType.equals("tomato")) 
						&& fWeight>0) {
					Fruit fruit = new Fruit(fType, fWeight);
					fBST.add(fruit);
				}
			}
		}
			catch(Exception e) {
				e.printStackTrace();
			}
		
		
		System.out.println("Values added!");
		System.out.println("Printing Preorder:");
		fBST.printPreorder();
		System.out.println("Printing In-Order:");
		fBST.printInOrder();
		System.out.println("Printing Post-Order:");
		fBST.printPostOrder();
		

		System.out.println("Deleting root fruit: apple	0.4859853412170728");
		fBST.remove(fBST.root.data);
		System.out.println("Fruit removed! Printing in In-Order");
		fBST.printInOrder();
	}

}
