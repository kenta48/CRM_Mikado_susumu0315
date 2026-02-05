import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select } from '../ui/select';
import { Search, X } from 'lucide-react';
import { CompanySearchParams } from '@crm/shared';

interface CompanySearchBarProps {
  onSearch: (params: CompanySearchParams) => void;
}

export function CompanySearchBar({ onSearch }: CompanySearchBarProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string>('');
  const [industry, setIndustry] = useState('');

  const handleSearch = () => {
    const params: CompanySearchParams = {};
    if (query) params.query = query;
    if (status) params.status = status as any;
    if (industry) params.industry = industry;
    onSearch(params);
  };

  const handleReset = () => {
    setQuery('');
    setStatus('');
    setIndustry('');
    onSearch({});
  };

  return (
    <div className="bg-white p-4 rounded-lg border space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <Input
            type="text"
            placeholder="法人名、メール、電話番号で検索..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <div>
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">すべてのステータス</option>
            <option value="active">活動中</option>
            <option value="inactive">非活動</option>
            <option value="prospect">見込み</option>
            <option value="lost">失注</option>
          </Select>
        </div>
        <div>
          <Input
            type="text"
            placeholder="業種"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button onClick={handleSearch}>
          <Search className="h-4 w-4 mr-2" />
          検索
        </Button>
        <Button variant="outline" onClick={handleReset}>
          <X className="h-4 w-4 mr-2" />
          クリア
        </Button>
      </div>
    </div>
  );
}
