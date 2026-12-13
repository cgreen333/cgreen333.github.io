import java.io.File;
import java.util.Scanner;
//ceily green
public class BoardGame {

	public static void main(String[] args) {

		boolean play = true;
		Scanner k = new Scanner(System.in);

		while(play) {
		String boardFileName;
		char[][] boardMap = new char[10][10];
		int[] robPos = new int[] {0,0};

		
		//read board file
			System.out.println("Enter Board file name");
			boardFileName = k.next();
			try {
				
				Scanner reader = new Scanner(new File(boardFileName));
				int y = 0;
				//find board size
				while(reader.hasNextLine() && y <boardMap.length) {

				String fileLine = reader.nextLine();
				
					for(int x = 0; x<boardMap[y].length; x++) {
						if(x<fileLine.length()) {
								boardMap[y][x] = fileLine.charAt(x);
						}
						
					}
					y++;
				}
				
			
				reader.close();
			}
			catch(Exception e) {
				e.printStackTrace();
			}
			
		
			//create LLQueue to process moves
			LLQueue<String> robotCom = new LLQueue<String>();
			
			//read file and find commands
				System.out.println("Enter file for robot commands");
				String fileName = k.next();
				try {
					Scanner scanner = new Scanner(new File(fileName));
					while(scanner.hasNextLine()) {
						String fileLine = scanner.nextLine().trim();
						//validation check
						if(!fileLine.equals("Move Up") && !fileLine.equals("Move Down") && !fileLine.equals("Move Left") && !fileLine.equals("Move Right"))
						{
							System.out.println("Invalid input found");
							continue;
						}
						//add command to queue
						robotCom.enqueue(fileLine);
					}
					scanner.close();
				}
				
				catch(Exception d) {
					d.printStackTrace();
				}
			

	//print map	
		
			for(int i=0; i<boardMap.length;i++) {
				for(int j =0; j<boardMap[i].length;j++) {
					if(i==0&&j==0)
						System.out.print('O');
					else {
						System.out.print(boardMap[i][j]);
					}
				}
				System.out.println();
			}
			
		
		
			
			int currY=robPos[0];
			int currX=robPos[1];
			
			System.out.println("Simulation begin");
			int moveCount=0;

			//checks if user wants to quit so it does not double prompt
			boolean quit = false;
			
			while(robotCom.hasNext()) {
				System.out.println();
				System.out.println("Command "+ moveCount);
				//stores move in the commands
				String move = robotCom.dequeue();
				int newY = currY;
				int newX = currX;
				
				//move logic
				
				//FOR MOVE UP
				if("Move Up".equals(move)) {
					newY=currY-1;
				}else if("Move Down".equals(move)){//for move down
					newY=currY+1;
				}else if("Move Left".equals(move)) {//for move left
					newX=currX-1;
				}else if("Move Right".equals(move)) {//for move right
					newX=currX+1;
				}
				//validate check if y value is less than 0, or x value is longer than map 
				boolean validBound=(newY>=0&&newY<boardMap.length&&newX>=0&&newX<boardMap[0].length);
				if(validBound==false) {
					System.out.println("CRASH");
					System.out.println("Simulation end");
					System.out.println("Quit? Enter quit to quit or no to run another simulation");
					String playChoice = k.next();
					if(playChoice.equals("quit")) {
						play=false;
					}
					quit = true;
					break;
				}
				//check for obstacle
				if(boardMap[newY][newX]=='X') {
					System.out.println("CRASH");
					System.out.println("Simulation end");
					System.out.println("Quit? Enter quit to quit or no to run another simulation");
					String playChoice = k.next();
					if(playChoice.equals("quit")) {
						play=false;
					}
					quit = true;
					break;
				}
				//if valid move, then move logic:
				currY=newY;
				currX=newX;
				robPos[0] = currY;
				robPos[1]=currX;
				//print new board
				for(int i=0; i<boardMap.length;i++) {
					for(int j =0; j<boardMap[i].length;j++) {
						if(i==currY&&j==currX)
							System.out.print('O');
						else {
							System.out.print(boardMap[i][j]);
						}
					}
					System.out.println();
					
				}
				moveCount+=1;

			}//rerun boolean check
			if(quit==false) {
				System.out.println("Simulation end");
				System.out.println("Quit? Enter quit to quit or no to run another simulation");
				String playChoice = k.next();
				if(playChoice.equals("quit")) {
					play=false;
				}
				
		}
		}
	}
	
}
