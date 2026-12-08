class claculator{
    int add(int a,int b ){
        return a+b;
    }
    int add(int a,int b,int c){
        return a+b+c;
    }
    double add(double a,double b){
        return a+b;
    }
    double add(double a,int b){
        return a+b;
    }
}


class Main {
    public static void main(String[] args) {
        claculator calci=new claculator();
        System.out.println(calci.add(3,4));
        System.out.println(calci.add(8,4));
        System.out.println(calci.add(354,5));
        System.out.println(calci.add(3,8));
    }
}
