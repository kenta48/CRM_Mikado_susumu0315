import { Company } from '@crm/shared';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  Edit,
  X,
} from 'lucide-react';

interface CompanyDetailProps {
  open: boolean;
  company: Company | null;
  onClose: () => void;
  onEdit: () => void;
}

export function CompanyDetail({ open, company, onClose, onEdit }: CompanyDetailProps) {
  if (!company) return null;

  const formatCurrency = (value?: number) => {
    if (!value) return '-';
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY',
    }).format(value);
  };

  const formatDate = (date?: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('ja-JP');
  };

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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-6 w-6" />
              {company.company_name}
            </DialogTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onEdit}>
                <Edit className="h-4 w-4 mr-2" />
                編集
              </Button>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                company.status
              )}`}
            >
              {getStatusLabel(company.status)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">基本情報</h3>

              {company.company_name_kana && (
                <div>
                  <p className="text-sm text-gray-500">法人名（かな）</p>
                  <p className="font-medium">{company.company_name_kana}</p>
                </div>
              )}

              {company.industry && (
                <div>
                  <p className="text-sm text-gray-500">業種</p>
                  <p className="font-medium">{company.industry}</p>
                </div>
              )}

              {company.employee_count && (
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">従業員数</p>
                    <p className="font-medium">{company.employee_count}名</p>
                  </div>
                </div>
              )}

              {company.annual_revenue && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">年間売上</p>
                    <p className="font-medium">{formatCurrency(company.annual_revenue)}</p>
                  </div>
                </div>
              )}

              {company.established_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">設立日</p>
                    <p className="font-medium">{formatDate(company.established_date)}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">連絡先</h3>

              {(company.postal_code || company.prefecture || company.city || company.address_line) && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">住所</p>
                    <p className="font-medium">
                      {company.postal_code && `〒${company.postal_code}`}
                      <br />
                      {company.prefecture}
                      {company.city}
                      {company.address_line}
                    </p>
                  </div>
                </div>
              )}

              {company.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">電話番号</p>
                    <p className="font-medium">{company.phone}</p>
                  </div>
                </div>
              )}

              {company.fax && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">FAX</p>
                    <p className="font-medium">{company.fax}</p>
                  </div>
                </div>
              )}

              {company.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">メールアドレス</p>
                    <a
                      href={`mailto:${company.email}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>
              )}

              {company.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">ウェブサイト</p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {company.website}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {company.notes && (
            <div>
              <h3 className="font-semibold text-lg border-b pb-2 mb-2">備考</h3>
              <p className="text-sm whitespace-pre-wrap">{company.notes}</p>
            </div>
          )}

          <div className="text-xs text-gray-500 border-t pt-4">
            <p>作成日: {formatDate(company.created_at)}</p>
            <p>更新日: {formatDate(company.updated_at)}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
