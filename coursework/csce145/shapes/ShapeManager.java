import java.io.*;
import java.util.Scanner;
//ceily green
public class ShapeManager {
	public static final String DELIM = "\t";
	public static LinkedBST<Shape> sBST = new LinkedBST<Shape>();

	public static void main(String[] args) {
		
		System.out.println("Welcome to the Shape Manager!");
		boolean play = true;
		while(play) {
		System.out.println();
		System.out.println("Enter 1. to read from a file");
		System.out.println("Enter 2. to print a tree traversal");
		System.out.println("Enter 3. to add a shape");
		System.out.println("Enter 4. to remove a shape");
		System.out.println("Enter 5. to search for a shape");
		System.out.println("Enter 6. to find the shape with the max area");
		System.out.println("Enter 7. to remove all shapes greater than a max area");
		System.out.println("Enter 8. to write to a file");
		System.out.println("Enter 0. to quit");
	
		Scanner k = new Scanner(System.in);
		int pChoice = k.nextInt();
		k.nextLine();
			if(pChoice==1) {
				ShapeManager.readFile();
			}
			//print
			if(pChoice==2) {
				System.out.println("Which traversal?");
				System.out.println("Enter 1. for Pre-Order");
				System.out.println("Enter 2. for In-Order");
				System.out.println("Enter 3. for Post-Order");
				int tChoice=k.nextInt();
				if(tChoice==1) {
					System.out.println("Printing Pre-Order");
					sBST.printPreorder();
				}
				else if(tChoice==2) {
					System.out.println("Printing In-Order");
					sBST.printInOrder();
				}
				else if(tChoice==3) {
					System.out.println("Printing Post-Order");
					sBST.printPostOrder();
				}
				else {
					System.out.println("Invalid input");
					continue;
				}

			}
			if(pChoice==3) {
				ShapeManager.addShape();
			}
			if(pChoice==4) {
				ShapeManager.removeShape();
			}
			if(pChoice==5) {
				ShapeManager.searchShape();
			}
			if(pChoice==6) {
				System.out.println("The shape with the max area is: "+sBST.printMaxInTree());
			}
			if(pChoice==7) {
				ShapeManager.removeGreater();
			}
			if(pChoice==8) {
				ShapeManager.write();
			}
			if(pChoice==0) {
				play=false;
			}
		
		}
		
		System.out.println("Goodbye");
		System.exit(0);
	}

	
	
	//read tasksfile

	public static void readFile() {
		System.out.println("Insert file name");
		Scanner k = new Scanner(System.in);
		String fileName = k.next();
		try {
			Scanner scanner = new Scanner(new File(fileName));
			while(scanner.hasNextLine()) {
				String fileLine = scanner.nextLine().trim();
				
				String[] splitLine = fileLine.split(DELIM);
				
				
				//fSType looks at first value of line which is fruit type
				String fSType = splitLine[0].trim();
				//add fruit to corresponding class
				if(fSType.toLowerCase().equals("circle")) {
					//get radius from the value in line
					String sRadius = splitLine[1].trim();
					//convert to double
					double radius = Double.parseDouble(sRadius);
					//create circle object from radius
					Shape circle = new Circle(radius);
					//add to tree
					sBST.add(circle);

				}
				if(fSType.toLowerCase().equals("rectangle")) {
					//takes length which is 2nd value in line
					String sLength = splitLine[1].trim();
					//takes width which is 3rd value in line
					String sWidth=splitLine[2].trim();
					//convert both to double
					double length = Double.parseDouble(sLength);
					double width = Double.parseDouble(sWidth);
					//create rectangle object 
					Shape rectangle = new Rectangle(length,width);
					//add to tree
					sBST.add(rectangle);
				}
				if(fSType.toLowerCase().equals("right triangle")) {
					//takes base which is 2nd value
					String sBase=splitLine[1].trim();
					//same w height
					String sHeight=splitLine[2].trim();
					//convert to double
					double base = Double.parseDouble(sBase);
					double height = Double.parseDouble(sHeight);
					//create RightT object
					Shape rightT=new RightT(base,height);
					//add to tree
					sBST.add(rightT);
				}
			}
			scanner.close();
		}
		catch(Exception e) {
			e.printStackTrace();
		}
				
		System.out.println("Printing In-Order after reading:");
		sBST.printInOrder();
	}
	
	
	
	//add
	public static void addShape() {
		System.out.println("Enter the type of shape to add");
		Scanner k = new Scanner(System.in);
		String sType = k.nextLine().trim();
		//if user inputs circle
		if(sType.toLowerCase().equals("circle")) {
			System.out.println("Enter radius");
			double radius = k.nextDouble();
			//uses radius input for new circle object
			Shape circle = new Circle(radius);
			//add to tree
			sBST.add(circle);
		}
		//if user inputs rectangle
		else if(sType.toLowerCase().equals("rectangle")) {
			System.out.println("Enter length");
			double length = k.nextDouble();
			System.out.println("Enter width");
			double width = k.nextDouble();
			Shape rectangle = new Rectangle(length,width);
			sBST.add(rectangle);
		}
		//if user inputs right triangle
		else if(sType.toLowerCase().equals("right triangle")) {
			System.out.println("Enter base");
			double base = k.nextDouble();
			System.out.println("Enter height");
			double height=k.nextDouble();
			Shape rightT=new RightT(base,height);
			sBST.add(rightT);
		}
		else {
			System.out.println("Invalid input");
		}
		
		
	}
	
	//remove
	public static void removeShape() {
		Scanner k = new Scanner(System.in);
		System.out.println("Enter the type of shape to remove");
		String sType = k.nextLine().trim();
		//if type is circle
		if(sType.toLowerCase().equals("circle")) {
			System.out.println("Enter radius");
			double radius = k.nextDouble();
			//create new circle object to find and remove
			Shape circle = new Circle(radius);
			sBST.remove(circle);
		}
		else if(sType.toLowerCase().equals("rectangle")) {
			System.out.println("Enter length");
			double length = k.nextDouble();
			System.out.println("Enter width");
			double width = k.nextDouble();
			//create new rectangle
			Shape rectangle = new Rectangle(length,width);
			//remove from sBST
			sBST.remove(rectangle);
		}
		else if(sType.toLowerCase().equals("right triangle")) {
			System.out.println("Enter base");
			double base = k.nextDouble();
			System.out.println("enter height");
			double height = k.nextDouble();
			//create new right tri
			Shape rightT=new RightT(base,height);
			sBST.remove(rightT);
		}
		else {
			System.out.println("Invalid Input");
		}
	}
	
	//search for a shape
	public static void searchShape() {
		Scanner k = new Scanner(System.in);
		System.out.println("Enter the type of shape to search for");
		String sType=k.nextLine();
		//if type is circle
		if(sType.toLowerCase().equals("circle")) {
			System.out.println("Enter radius");
			double radius = k.nextDouble();
			//create new circle object to find 
			Shape circle = new Circle(radius);
			System.out.println("Was the shape found?"+sBST.search(circle));
		}
		else if(sType.toLowerCase().equals("rectangle")) {
			System.out.println("Enter length");
			double length = k.nextDouble();
			System.out.println("Enter width");
			double width = k.nextDouble();
			//create new rectangle
			Shape rectangle = new Rectangle(length,width);
			//search from sBST
			System.out.println("Was the shape found?"+sBST.search(rectangle));

		}
		else if(sType.toLowerCase().equals("right triangle")) {
			System.out.println("Enter base");
			double base = k.nextDouble();
			System.out.println("enter height");
			double height = k.nextDouble();
			//create new right tri
			Shape rightT=new RightT(base,height);
			System.out.println("Was the shape found?"+sBST.search(rightT));		
		}
		else {
			System.out.println("Invalid Input");
		}

		
		
	}
	//remove shapes greater than a given area
	public static void removeGreater() {
		System.out.println("Enter a max area to remove shapes that have greater than");
		Scanner k = new Scanner(System.in);
		double max=k.nextDouble();
		//create node to compare based off input
		Shape temp= new Circle(Math.sqrt(max/Math.PI));
		sBST.removeGreaterThan(temp);
	}
	
	public static void write() {
		System.out.println("Enter file name");
		Scanner k = new Scanner(System.in);
		String fName = k.next();

		try {
			PrintWriter writer = new PrintWriter(new FileOutputStream(new File(fName)));
			sBST.writeToFile(writer);
			writer.close();
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}
	
	
}
