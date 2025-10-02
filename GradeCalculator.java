import java.util.Scanner;

public class GradeCalculator {

    public static void main(String[] args) {
        Scanner stdin = new Scanner(System.in);

    int numOfStudent, passed = 0, failed = 0;
    double grades[];
    String output = "";

        System.out.print("Enter the number of student: ");
        numOfStudent = stdin.nextInt();

        grades = new double[numOfStudent];

        for (int i = 0; i < numOfStudent; i++) {
            System.out.printf("Enter grade for student %d: ", i + 1);
            grades[i] = stdin.nextDouble();

            char letterGrade;

            if (grades[i] >= 90 && grades[i] <= 100) {
                letterGrade = 'A';
            } else if (grades[i] >= 80 && grades[i] <= 89) {
                letterGrade = 'B';
            } else if (grades[i] >= 70 && grades[i] <= 79) {
                letterGrade = 'C';
            } else if (grades[i] >= 60 && grades[i] <= 69) {
                letterGrade = 'D';
            } else {
                letterGrade = 'F';
            }

            String remarks;
            switch (letterGrade) {
                case 'A' -> {
                    remarks = "Excellent Work!";
                    passed++;
                }
                case 'B' -> {
                    remarks = "Good Job!";
                    passed++;
                }
                case 'C' -> {
                    remarks = "You Passed!";
                    passed++;
                }
                case 'D' -> {
                    remarks = "Needs Improvement!";
                    failed++;
                }
                default -> {
                    remarks = "Failed. Try harder next time!";
                    failed++;
                }
            }

            output += String.format("%-15d %-15.2f %-15s %-15s \n", i + 1, grades[i], letterGrade, remarks);
        }
        
            System.out.println();
            System.out.printf("%-15s %-15s %-15s %-15s", "Student", "Grade", "Letter", "Remarks");
            System.out.println();
            System.out.println("--------------------------------------------------------------------------------");
            System.out.print(output);
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("Total Passed: " + passed);
            System.out.println("Total Failed: " + failed);
    }
}