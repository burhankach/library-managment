from books.book_api import search_book

def show_book_menu() :
    print("\n")
    print("================================")
    print("             BOOKS")
    print("================================")
    print("1. Search Book")
    print("2. Add Book")
    print("3. Veiw Book")
    print("4. Update Book")
    print("5. Delete Book")
    print("6. Back")
    print("================================")


def start_book_menu() :

    while True :
        show_book_menu()

        choice = input("Enter your choice : ")

        match choice :
            case "1":
                print("\n========== SEARCH BOOK ==========")

                title = input("Enter book title: ")

                response = search_book(title)

                if response is not None:
                    print("\nBackend Status:", response.status_code)
                    print("Backend Response:", response.text)

            case "2":
                print("\n Add Book selected")

            case "3":
                print("\n View Book selected")

            case "4":
                print("\n Update Book selected")

            case "5":
                print("\n Delete Book selected")

            case "6":
                print("\n Returning to main menu...")
                break

            case _:
                print("\n Invalid choice. Please enter 1-6.")