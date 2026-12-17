import { transactions as examples } from '../../server.json'

export interface CreateTransactionInput {
    description: string
    price: number
    category: string
    type: 'income' | 'outcome'
}

export interface Transaction extends CreateTransactionInput {
    id: number | string
    createdAt: string
}

export const isPagesDemo = import.meta.env.MODE === 'pages'
const storagePrefix = 'dt-money:transaction:'

function matchesQuery(transaction: Transaction, query: string) {
    const term = query.toLocaleLowerCase()
    return Object.values(transaction).some(value => String(value).toLocaleLowerCase().includes(term))
}

function readBrowserTransactions(): Transaction[] {
    const transactions: Transaction[] = examples.map(row => ({
        ...row,
        type: row.type === 'income' ? 'income' : 'outcome',
    }))
    for (const key of Object.keys(localStorage)) {
        if (key.startsWith(storagePrefix)) {
            const value = localStorage.getItem(key)
            if (value) transactions.push(JSON.parse(value))
        }
    }
    return transactions
}

export async function listTransactions(query = ''): Promise<Transaction[]> {
    if (isPagesDemo) {
        return readBrowserTransactions()
            .filter(transaction => matchesQuery(transaction, query))
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }
    const { api } = await import('./axios')
    const { data } = await api.get<Transaction[]>('transactions', {
        params: { _sort: 'createdAt', _order: 'desc', q: query },
    })
    return data
}

export async function saveTransaction(input: CreateTransactionInput): Promise<Transaction> {
    const entry = { ...input, createdAt: new Date().toISOString() }
    if (isPagesDemo) {
        const transaction = { ...entry, id: crypto.randomUUID() }
        localStorage.setItem(storagePrefix + transaction.id, JSON.stringify(transaction))
        return transaction
    }
    const { api } = await import('./axios')
    const { data } = await api.post<Transaction>('transactions', entry)
    return data
}
