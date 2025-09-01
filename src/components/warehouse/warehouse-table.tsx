import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function WarehouseTable({ warehouses }) {
  return (
    <Table>
      <TableCaption>A list of your warehouses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Warehouse ID</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Capacity</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {warehouses.map((warehouse) => (
          <TableRow key={warehouse.id}>
            <TableCell className="font-medium">{warehouse.id}</TableCell>
            <TableCell>{warehouse.location}</TableCell>
            <TableCell>{warehouse.capacity}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
