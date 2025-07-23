export default function Transactions() {
    const [txs, setTxs] = useState([]);
    useEffect(() => { getTransactions(userId).then(setTxs); }, []);
    return <TransactionList items={txs} />;
  }
  