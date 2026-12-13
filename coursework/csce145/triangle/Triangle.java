//ceily green


import java.awt.*;
import javax.swing.*;
import java.util.*;

public class Triangle extends Canvas {
    private static final double PIXEL_LIMIT = 40;

	public static void main(String[] args) {
		//create frame to hold window
		JFrame frame = new JFrame("Triangle");
		//sets width and height
		frame.setSize(800,1200);
		Triangle t = new Triangle();
		frame.add(t);
		//frame cannot be visible until set
		frame.setVisible(true);
		//
		frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
		
	}
	
	
	
	//called by setVisible
		public void paint(Graphics g) {			
			//bottom left cords
			Point a = new Point(0,600);
			//top middle cords
			Point b = new Point(300,0);
			//bottom right cords
			Point c = new Point(600,600);
			
			
			//draw first tri
			int[] xPs= {a.x,b.x,c.x};
			int[] yPs= {a.y,b.y,c.y};
			
			g.setColor(Color.black);
			g.fillPolygon(xPs, yPs, 3);

			//recursive call
			drawTri(a,b,c,g);
		}

		
		//recursion
		public void drawTri(Point a, Point b, Point c,Graphics g) {
	    int side = 900;
	        //checks if x value for 3rd point is <4
	        if (c.x-a.x <= PIXEL_LIMIT) {
	            return;
	        }
			// calculate midpoints
	        Point mAB = new Point((a.x + b.x) / 2, (a.y + b.y) / 2); //pointA.x + pointB.x /2, a.y+b.y/2
	        Point mBC = new Point((b.x + c.x) / 2, (b.y + c.y) / 2);//b.x+c.x/2 etc
	        Point mCA = new Point((c.x + a.x) / 2, (c.y + a.y) / 2);
			
			//populate new midpoint arrays for fillpoly
			int[] xMid = {mAB.x, mBC.x, mCA.x};
			int[] yMid = {mAB.y, mBC.y, mCA.y};
			g.setColor(Color.WHITE);
			g.fillPolygon(xMid, yMid, 3);			
		
			//recursive, takes original triangle a,b,c points and uses new midpoints 
		    drawTri(a, mAB, mCA, g);
		    drawTri(mAB, b, mBC, g);
		    drawTri(mCA, mBC, c, g);
			
			
			
			
		}
		
		
		
		
		




}



