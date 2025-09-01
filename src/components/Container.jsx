import { useEffect, useState } from "react";
import History from "./History";
import ExpenseForm from "./ExpenseForm";
import { toast } from "react-toastify";
import BalanceCointainer from "./BalanceContainer";

const Container = () => {
    const [transactions, setTransactions] = useState([])
    const [editItem, setEditItem] = useState(null)
    const addExpense = async (title, amount) => {
        await fetch("http://localhost:3000/addExpense", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, amount })
        })
        getAllExpense();
        toast.success("Transaction added successfully!!")
    };

    useEffect(() => {
        getAllExpense();
    }, [])
    const getAllExpense = async () => {
        const response = await fetch("http://localhost:3000/getExpense");
        const data = await response.json();
        setTransactions(data);
    }
    const deleteExpense = async (id) => {
        await fetch("http://localhost:3000/deleteExpense", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        })
        getAllExpense();
        toast.success("Transaction deleted successfully")
    }

    const updateExpense = async (id, title, amount) => {
        await fetch("http://localhost:3000/editExpense", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, title, amount })
        })
        getAllExpense();
    }

    const editExpense = (item) => {
        setEditItem(item)
    }

    const findHistory = (searchHistory) => {
        return transactions.find((txn) => txn.title === searchHistory)
    }


    return (
        <div className="container">
            <h2>Expense Tracker</h2>
            <BalanceCointainer transactions={transactions} />
            <History transactions={transactions} deleteExpense={deleteExpense} editExpense={editExpense} findHistory={findHistory} />
            <ExpenseForm addExpense={addExpense} editItem={editItem} setEditItem={setEditItem} updateExpense={updateExpense} />
        </div>
    )
}
export default Container;
