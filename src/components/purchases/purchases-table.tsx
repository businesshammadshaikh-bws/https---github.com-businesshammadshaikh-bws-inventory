import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function PurchasesTable({ purchases }) {
  return (
    <Table>
      <TableCaption>A list of your purchases.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Purchase ID</TableHead>
          <TableHead>Supplier</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {purchases.map((purchase) => (
          <TableRow key={purchase.id}>
            <TableCell className="font-medium">{purchase.id}</TableCell>
            <TableCell>{purchase.supplier}</TableCell>
            <TableCell>{new Date(purchase.date).toLocaleDateString()}</TableCell>
            <TableCell className="text-right">${purchase.total.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
