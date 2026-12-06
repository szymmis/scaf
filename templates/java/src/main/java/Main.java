import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static int partOne(ArrayList<String> input) {
        return -1;
    }

    //**scaf**|public static int partTwo(ArrayList<String> input) {
    //**scaf**| return -1;
    //**scaf**|}

    public static void main(String[] args) {
        File input = new File("input.txt");
        ArrayList<String> lines = new ArrayList<>();

        try (Scanner reader = new Scanner(input)) {
            while (reader.hasNextLine()) {
                lines.add(reader.nextLine());
            }

        } catch (FileNotFoundException e) {
            e.printStackTrace();
        }

        System.out.println("Part One: " + partOne(lines));
        //**scaf**|System.out.println("Part Two: " + partTwo(lines));
    }
}
