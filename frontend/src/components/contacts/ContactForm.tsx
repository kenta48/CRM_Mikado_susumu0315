import { useState, useEffect } from 'react';
import { Contact, CreateContactDto } from '@crm/shared';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';

interface ContactFormProps {
  open: boolean;
  contact: Contact | null;
  companyId: number;
  onClose: () => void;
  onSubmit: (data: CreateContactDto) => void;
  loading?: boolean;
}

export function ContactForm({
  open,
  contact,
  companyId,
  onClose,
  onSubmit,
  loading,
}: ContactFormProps) {
  const [formData, setFormData] = useState<CreateContactDto>({
    company_id: companyId,
    last_name: '',
    first_name: '',
    last_name_kana: '',
    first_name_kana: '',
    title: '',
    department: '',
    email: '',
    phone: '',
    mobile: '',
    notes: '',
    is_primary: false,
  });

  useEffect(() => {
    if (contact) {
      setFormData({
        company_id: contact.company_id,
        last_name: contact.last_name,
        first_name: contact.first_name,
        last_name_kana: contact.last_name_kana || '',
        first_name_kana: contact.first_name_kana || '',
        title: contact.title || '',
        department: contact.department || '',
        email: contact.email || '',
        phone: contact.phone || '',
        mobile: contact.mobile || '',
        notes: contact.notes || '',
        is_primary: contact.is_primary,
      });
    } else {
      setFormData({
        company_id: companyId,
        last_name: '',
        first_name: '',
        last_name_kana: '',
        first_name_kana: '',
        title: '',
        department: '',
        email: '',
        phone: '',
        mobile: '',
        notes: '',
        is_primary: false,
      });
    }
  }, [contact, companyId, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof CreateContactDto, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{contact ? '担当者情報編集' : '新規担当者登録'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="last_name">
                姓 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="last_name"
                value={formData.last_name}
                onChange={(e) => handleChange('last_name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="first_name">
                名 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="first_name"
                value={formData.first_name}
                onChange={(e) => handleChange('first_name', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="last_name_kana">姓（かな）</Label>
              <Input
                id="last_name_kana"
                value={formData.last_name_kana}
                onChange={(e) => handleChange('last_name_kana', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="first_name_kana">名（かな）</Label>
              <Input
                id="first_name_kana"
                value={formData.first_name_kana}
                onChange={(e) => handleChange('first_name_kana', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">役職</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">部署</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => handleChange('department', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">メールアドレス</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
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
              <Label htmlFor="mobile">携帯電話</Label>
              <Input
                id="mobile"
                value={formData.mobile}
                onChange={(e) => handleChange('mobile', e.target.value)}
                placeholder="090-1234-5678"
              />
            </div>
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

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="is_primary"
              checked={formData.is_primary}
              onChange={(e) => handleChange('is_primary', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <Label htmlFor="is_primary" className="cursor-pointer">
              主要担当者として設定
            </Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              キャンセル
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? '保存中...' : contact ? '更新' : '登録'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
