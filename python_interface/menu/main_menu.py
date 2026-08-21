def show_menu() :
    print("\n")
    print("======================================")
    print("       LIBRARY MANAGMENT SYSTEM")
    print("======================================")
    print("1. Books")
    print("2. Transactions")
    print("3. Exit")
    print("======================================")

def start_menu() :
    while True:
        choice = input("Enter your choice : ")

        if choice == "1" :
            print("\n Books module coming next ...")
        
        elif choice == "2" :
            print("\n Transactions module coming next ...")

        elif choice == "3" :
            print("\n Exiting Library Managment System ...")
            break

        else : 
            print("\n Invalid choice. Please enter from 1-3.")