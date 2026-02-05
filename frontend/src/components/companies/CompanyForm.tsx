import { useState, useEffect } from 'react';
import { Company, CreateCompanyDto } from '@crm/shared';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';

interface CompanyFormProps {
  open: boolean;
  company: Company | null;
  onClose: () => void;
  onSubmit: (data: CreateCompanyDto) => void;
  loading?: boolean;
}

export function CompanyForm({ open, company, onClose, onSubmit, loading }: CompanyFormProps) {
  const [formData, setFormData] = useState<CreateCompanyDto>({
    company_name: '',
    company_name_kana: '',
    postal_code: '',
    prefecture: '',
    city: '',
    address_line: '',
    phone: '',
    fax: '',
    email: '',
    website: '',
    industry: '',
    employee_count: undefined,
    annual_revenue: undefined,
    established_date: '',
    notes: '',
    status: 'active',
  });

  useEffect(() => {
    if (company) {
      setFormData({
        company_name: company.company_name,
        company_name_kana: company.company_name_kana || '',
        postal_code: company.postal_code || '',
        prefecture: company.prefecture || '',
        city: company.city || '',
        address_line: company.address_line || '',
        phone: company.phone || '',
        fax: company.fax || '',
        email: company.email || '',
        website: company.website || '',
        industry: company.industry || '',
        employee_count: company.employee_count,
        annual_revenue: company.annual_revenue,
        established_date: company.established_date || '',
        notes: company.notes || '',
        status: company.status,
      });
    } else {
      setFormData({
        company_name: '',
        company_name_kana: '',
        postal_code: '',
        prefecture: '',
        city: '',
        address_line: '',
        phone: '',
        fax: '',
        email: '',
        website: '',
        industry: '',
        employee_count: undefined,
        annual_revenue: undefined,
        established_date: '',
        notes: '',
        status: 'active',
      });
    }
  }, [company, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof CreateCompanyDto, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{company ? '法人情報編集' : '新規法人登録'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company_name">
                法人名 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="company_name"
                value={formData.company_name}
                onChange={(e) => handleChange('company_name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company_name_kana">法人名（かな）</Label>
              <Input
                id="company_name_kana"
                value={formData.company_name_kana}
                onChange={(e) => handleChange('company_name_kana', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="postal_code">郵便番号</Label>
              <Input
                id="postal_code"
                value={formData.postal_code}
                onChange={(e) => handleChange('postal_code', e.target.value)}
                placeholder="100-0001"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prefecture">都道府県</Label>
              <Input
                id="prefecture"
                value={formData.prefecture}
                onChange={(e) => handleChange('prefecture', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">市区町村</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address_line">番地・建物名</Label>
            <Input
              id="address_line"
              value={formData.address_line}
              onChange={(e) => handleChange('address_line', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">電話番号</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="03-1234-5678"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fax">FAX番号</Label>
              <Input
                id="fax"
                value={formData.fax}
                onChange={(e) => handleChange('fax', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">メールアドレス</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">ウェブサイト</Label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => handleChange('website', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="industry">業種</Label>
              <Input
                id="industry"
                value={formData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">
                ステータス <span className="text-red-500">*</span>
              </Label>
              <Select
                id="status"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                required
              >
                <option value="active">活動中</option>
                <option value="inactive">非活動</option>
                <option value="prospect">見込み</option>
                <option value="lost">失注</option>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="employee_count">従業員数</Label>
              <Input
                id="employee_count"
                type="number"
                value={formData.employee_count || ''}
                onChange={(e) =>
                  handleChange('employee_count', e.target.value ? parseInt(e.target.value) : undefined)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="annual_revenue">年間売上（円）</Label>
              <Input
                id="annual_revenue"
                type="number"
                value={formData.annual_revenue || ''}
                onChange={(e) =>
                  handleChange('annual_revenue', e.target.value ? parseFloat(e.target.value) : undefined)
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="established_date">設立日</Label>
            <Input
              id="established_date"
              type="date"
              value={formData.established_date}
              onChange={(e) => handleChange('established_date', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">備考</Label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              キャンセル
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? '保存中...' : company ? '更新' : '登録'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
