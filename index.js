import java.util.Scanner;

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int units = sc.nextInt();
        double bill = 0;

        if (units <= 50) {
            bill = units * 2;
        } else if (units <= 150) {
            bill = (50 * 2) + ((units - 50) * 3);
        } else if (units <= 250) {
            bill = (50 * 2) + (100 * 3) + ((units - 150) * 5);
        } else {
            bill = (50 * 2) + (100 * 3) + (100 * 5) + ((units - 250) * 8);
        }

        double surcharge = bill * 0.20;
        double totalBill = bill + surcharge;

        System.out.println(totalBill);

        sc.close();
    }
}
