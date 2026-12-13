//ceily green
import java.util.*;
public class AdjMatrixGraph {

	double adjMatrix[][];
	public static final int DEF_VERT_COUNT=10;
	private LinkedList<Integer> markedList;//used for DFS
	private Queue<Integer> vQ;//used for BFS
	//default constructor
	public AdjMatrixGraph() {
		adjMatrix=new double[DEF_VERT_COUNT][DEF_VERT_COUNT];
		markedList=new LinkedList<Integer>();
		vQ = new LinkedList<Integer>();


	}
	//parameterized constructor
	public AdjMatrixGraph(int verts) {
		if(verts>1)
			adjMatrix = new double[verts][verts];
		else
			adjMatrix=new double[DEF_VERT_COUNT][DEF_VERT_COUNT];
		markedList=new LinkedList<Integer>();
		vQ = new LinkedList<Integer>();

	}
	//addedge method
	public void addEdge(int fromVert,int toVert,double weight) {
		//need index of fromVertex, index of toVertex & edge weight
				if(!isValid(fromVert)||!isValid(toVert))
					return;//if fromVert or toVert is invalid
				adjMatrix[fromVert][toVert]=weight;//assign value to weight
	}
	//validation method to check if indices are in range
	private boolean isValid(int index) {
		//check if index is valid
		return index>=0&& index<adjMatrix.length;
	}
	//just print values line by line
	public void printAdjMatrix() {
		for(int i=0;i<adjMatrix.length;i++) {
			for(int j=0;j<adjMatrix[i].length;j++) 
				System.out.print(adjMatrix[i][j]+" | " );
			System.out.println();
			
		}
	}
	//print DFS
	//search depth first using stack&recursion
		public void printDFS() {
			markedList.clear();//clean it out
			printDFS(0);//vertex1/index0 to start
		}
		
		private void printDFS(int currIndex) {
			System.out.println(currIndex);
			markedList.add(currIndex);//add so you dont revisit
			for(int i=0;i<adjMatrix.length;i++)//breaks ties by going in numerical order
				if(adjMatrix[currIndex][i]!=0.0&&!markedList.contains(i))
					printDFS(i);//if there is an edge from currindex to i and it is not already in list
		}
		//method to DFS from input
		public void printDFSFrom(int vert) {
			markedList.clear();//clean it out
			printDFSFromPri(vert);//input vertex to start
		}
		
		private void printDFSFromPri(int currIndex) {
			System.out.println(currIndex);
			markedList.add(currIndex);//add so you dont revisit
			for(int i=0;i<adjMatrix.length;i++)//breaks ties by going in numerical order
				if(adjMatrix[currIndex][i]!=0.0&&!markedList.contains(i))
					printDFSFromPri(i);//if there is an edge from currindex to i and it is not already in list
		}


		//breadth first search using queue
		public void printBFS() {
			markedList.clear();
			vQ.clear();
			markedList.add(0);
			vQ.add(0);
			System.out.println(0);
			while(!vQ.isEmpty()) {
				int currI=vQ.remove();//dequeue first element
				markedList.add(currI);//add it to the markedList 
				for(int i=0;i<adjMatrix.length;i++) {
					if(!markedList.contains(i)&&!vQ.contains(i)&&adjMatrix[currI][i]!=0.0) {
						//if it is not in markedlist yet and not in queue yet and has an edge
						System.out.println(i);
						vQ.add(i);
					}
				}
			}
		}
		//method to BFS from input
		public void printBFSFrom(int vert) {
			markedList.clear();
			vQ.clear();
			markedList.add(vert);
			vQ.add(vert);
			System.out.println(vert);
			while(!vQ.isEmpty()) {
				int currI=vQ.remove();//dequeue first element
				markedList.add(currI);//add it to the markedList 
				for(int i=0;i<adjMatrix.length;i++) {
					if(!markedList.contains(i)&&!vQ.contains(i)&&adjMatrix[currI][i]!=0.0) {
						//if it is not in markedlist yet and not in queue yet and has an edge
						System.out.println(i);
						vQ.add(i);
					}
				}
			}
		}
		
		
		
}
