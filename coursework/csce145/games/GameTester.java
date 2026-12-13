import java.util.Scanner;
import java.io.*;
public class GameTester {
//ceily green
	//"./Collection.txt"
	public static GenLL<String> totalNameList = new GenLL<String>();
	public static GenLL<String> totalConsoleList = new GenLL<String>();
	public static GenLL<String> specNameList=new GenLL<String>();
	public static GenLL<String> specConsoleList=new GenLL<String>();
	
	public static final String DELIM = "\t";
	public static final int FIELD_AMT = 2;

	public static void main(String[] args) {
	
		System.out.println("Welcome to the Video Game Database");
		boolean play = true;
		while(play) {
		Scanner k = new Scanner(System.in);
		System.out.println("Enter 1 to load database");
		System.out.println("Enter 2 to search database");
		System.out.println("Enter 3 to print current results to console");
		System.out.println("Enter 4 to print current results to a file");
		System.out.println("Enter 0 to quit");
		int choice = k.nextInt();
		//validation check
		if(choice != 1 && choice != 2 && choice != 3 && choice != 4 && choice !=0) {
			System.out.println("Invalid choice");
			continue;
		}
		
		switch(choice) {
		case 1:
			try {	
				//Read text file
				k.nextLine();
				System.out.println("Enter file name");
				String fileName = k.next();
				Scanner fileScanner = new Scanner(new File(fileName));
				
				while(fileScanner.hasNextLine()) {
					String fileLine = fileScanner.nextLine();
					
					String[] splitLines = fileLine.split(DELIM);
					
					//line validation
					if(splitLines.length!=FIELD_AMT)
						continue;
					String vName = splitLines[0];
					String vConsole = splitLines[1];
					
					totalNameList.add(vName);

					totalConsoleList.add(vConsole);
					
				}				
				}
			catch(Exception e) {
				e.printStackTrace();
				}
			System.out.println();

			continue;
			
		case 2: 
		System.out.println("Enter name of the game or '*' for all");
		String chosenName = k.next();
		//validation check :D
		
			if(chosenName == null) {
				System.out.println("Null Value");
				continue;
			}
		
		
		
		
			if(chosenName.equals("*")) { 
				
				System.out.println("Enter name of console or '*' for all");
				String chosenConsole=k.next();
				
				if(chosenConsole == null) {
					System.out.println("Null Value");
					continue;
				}
				
				
				if(chosenConsole.equals("*")) {
					//if chosen name =* and chosen console = *
					while(totalConsoleList.hasMore()) {
					System.out.println(totalNameList.getCurrent()+" "+totalConsoleList.getCurrent());
					specConsoleList.add(totalConsoleList.getCurrent());
					specNameList.add(totalNameList.getCurrent());
					totalConsoleList.gotoNext();
					totalNameList.gotoNext();
					
					}
					totalConsoleList.reset();
					totalNameList.reset();
					System.out.println();

					continue;
				}
				else{
					//if chosen name =* and chosen console !=*
					while(totalConsoleList.hasMore()) {
					if(totalConsoleList.getCurrent().toLowerCase().contains(chosenConsole.toLowerCase())) {
						System.out.println(totalNameList.getCurrent()+" "+totalConsoleList.getCurrent());
						specConsoleList.add(totalConsoleList.getCurrent());
						specNameList.add(totalNameList.getCurrent());
						

					}
					totalConsoleList.gotoNext();
					totalNameList.gotoNext();
					
					}
					totalConsoleList.reset();
					totalNameList.reset();
					System.out.println();

					continue;
					
				}//
				
				
			}
			//if name !=*
			else {
				System.out.println("Enter name of console or '*' for all");
				String chosenConsole=k.next();
				//if name !=* && console = *
				if(chosenConsole.equals("*")) {
					while(totalNameList.hasMore()) {
						
						if(totalNameList.getCurrent().toLowerCase().contains(chosenName.toLowerCase())) {
							System.out.println(totalNameList.getCurrent()+" "+totalConsoleList.getCurrent());
							specConsoleList.add(totalConsoleList.getCurrent());
							specNameList.add(totalNameList.getCurrent());
														
						}
						totalConsoleList.gotoNext();
						totalNameList.gotoNext();

					
					}
					totalConsoleList.reset();
					totalNameList.reset();

					System.out.println();

					continue;
					
					
					
					
				}//if name != * &&  console !=*
				else{
					while(totalConsoleList.hasMore()) {
					if(totalConsoleList.getCurrent().toLowerCase().contains(chosenConsole.toLowerCase())
							&& totalNameList.getCurrent().toLowerCase().contains(chosenName.toLowerCase())) {
						System.out.println(totalNameList.getCurrent()+" "+totalConsoleList.getCurrent());
						specConsoleList.add(totalConsoleList.getCurrent());
						specNameList.add(totalNameList.getCurrent());
					}
					totalConsoleList.gotoNext();
					totalNameList.gotoNext();

					}
					totalConsoleList.reset();
					totalNameList.reset();
					System.out.println();
					continue;
					
				}
				}
			
			//print results to console
		case 3:
			while(specConsoleList.hasMore() && specNameList.hasMore()) {
				System.out.println(specNameList.getCurrent() +" "+ specConsoleList.getCurrent());
				specNameList.gotoNext();
				specConsoleList.gotoNext();
				}
			specNameList.reset();
			specConsoleList.reset();
			System.out.println();
			continue;
			
			//print results to file
		case 4:
			System.out.println("Enter file name");
			String outputName = k.next();
			if(outputName == null) {
				System.out.println("Null Value");
				continue;
			}
			try {
				System.out.println("Would you like to append? Yes or No");
				String aChoice = k.next().toLowerCase();
				if(aChoice == null) {
					System.out.println("Null Value");
					continue;
				}
				//yes append
				if(aChoice.equals("yes")) {
					PrintWriter appWriter = new PrintWriter(new FileOutputStream(new File(outputName),true));
					while(specNameList.hasMore()) {
						//print each line by line
						appWriter.println(specNameList.getCurrent() + " " + specConsoleList.getCurrent());
						specNameList.gotoNext();
						specConsoleList.gotoNext();
						}
					specNameList.reset();
					specConsoleList.reset();
					System.out.println();
					appWriter.close();
					continue;
					}
				
				//if no append
				else {
					PrintWriter writer = new PrintWriter(new FileOutputStream(new File(outputName)));
					while(specNameList.hasMore()) {
						//print each line by line
						writer.println(specNameList.getCurrent() + " " + specConsoleList.getCurrent());
						specNameList.gotoNext();
						specConsoleList.gotoNext();
						}
					specNameList.reset();
					specConsoleList.reset();
					System.out.println();
					writer.close();
					continue;

				}
			
			}
			catch(Exception e) {
				e.printStackTrace();
			}
			
		case 0:
			System.out.println("Bye");
			play = false;
			
			
			
			
			
			
			
			}
			
		
			
			
		}
		
				
	
	
	}
	}


