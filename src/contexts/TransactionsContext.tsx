import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { createContext } from 'use-context-selector'
import {
    CreateTransactionInput, Transaction, isPagesDemo, listTransactions, saveTransaction,
} from '../lib/transactions'

interface TransactionContextType {
    transactions: Transaction[]
    error: string | null
    fetchTransactions: (query?: string) => Promise<void>
    createTransaction: (data: CreateTransactionInput) => Promise<void>
}

export const TransactionsContext = createContext<TransactionContextType>({} as TransactionContextType)

export function TransactionsProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [error, setError] = useState<string | null>(null)
    const currentQuery = useRef('')
    const requestId = useRef(0)

    const fetchTransactions = useCallback(async (query = '') => {
        currentQuery.current = query
        const id = ++requestId.current
        try {
            const rows = await listTransactions(query)
            if (id === requestId.current) {
                setTransactions(rows)
                setError(null)
            }
        } catch {
            if (id === requestId.current) setError('Não foi possível carregar as transações.')
        }
    }, [])

    const createTransaction = useCallback(async (data: CreateTransactionInput) => {
        await saveTransaction(data)
        await fetchTransactions(currentQuery.current)
    }, [fetchTransactions])

    useEffect(() => {
        fetchTransactions()
        if (isPagesDemo) {
            const refresh = () => fetchTransactions(currentQuery.current)
            window.addEventListener('storage', refresh)
            return () => window.removeEventListener('storage', refresh)
        }
    }, [fetchTransactions])

    return (
        <TransactionsContext.Provider value={{ transactions, error, fetchTransactions, createTransaction }}>
            {children}
        </TransactionsContext.Provider>
    )
}
