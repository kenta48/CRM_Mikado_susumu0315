import { Company } from '@crm/shared';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Button } from '../ui/button';
import { Building2, Edit, Trash2 } from 'lucide-react';

interface CompanyListProps {
  companies: Company[];
  onEdit: (company: Company) => void;
  onDelete: (id: number) => void;
  onView: (company: Company) => void;
}

export function CompanyList({ companies, onEdit, onDelete, onView }: CompanyListProps) {
  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      active: '活動中',
      inactive: '非活動',
      prospect: '見込み',
      lost: '失注',
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      prospect: 'bg-blue-100 text-blue-800',
      lost: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (companies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <Building2 className="h-12 w-12 mb-4 text-gray-400" />
        <p className="text-lg font-medium">法人が登録されていません</p>
        <p className="text-sm">新しい法人を登録してください</p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>法人名</TableHead>
            <TableHead>業種</TableHead>
            <TableHead>電話番号</TableHead>
            <TableHead>メール</TableHead>
            <TableHead>ステータス</TableHead>
            <TableHead className="text-right">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company) => (
            <TableRow
              key={company.id}
              className="cursor-pointer"
              onClick={() => onView(company)}
            >
              <TableCell className="font-medium">{company.company_name}</TableCell>
              <TableCell>{company.industry || '-'}</TableCell>
              <TableCell>{company.phone || '-'}</TableCell>
              <TableCell>{company.email || '-'}</TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                    company.status
                  )}`}
                >
                  {getStatusLabel(company.status)}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(company)}
                    title="編集"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(company.id)}
                    title="削除"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
