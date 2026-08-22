from books.book_menu import start_book_menu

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
        show_menu()
        choice = input("Enter your choice : ")
        match choice :
            case "1" :
                start_book_menu()
        
            case "2" :
                print("\n Transactions module coming next ...")

            case "3" :
                print("\n Exiting Library Managment System ...")
                break

            case _ : 
                print("\n Invalid choice. Please enter from 1-3.")