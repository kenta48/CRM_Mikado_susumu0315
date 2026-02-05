import { useState, useEffect } from 'react';
import { Company, CompanySearchParams, CreateCompanyDto } from '@crm/shared';
import { useCompanies } from '../hooks/useCompanies';
import { CompanyList } from '../components/companies/CompanyList';
import { CompanySearchBar } from '../components/companies/CompanySearchBar';
import { CompanyForm } from '../components/companies/CompanyForm';
import { CompanyDetail } from '../components/companies/CompanyDetail';
import { Button } from '../components/ui/button';
import { Plus, RefreshCw } from 'lucide-react';

export function CompaniesPage() {
  const {
    companies,
    loading,
    error,
    pagination,
    fetchCompanies,
    createCompany,
    updateCompany,
    deleteCompany,
  } = useCompanies();

  const [searchParams, setSearchParams] = useState<CompanySearchParams>({});
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    fetchCompanies(searchParams);
  }, []);

  const handleSearch = (params: CompanySearchParams) => {
    setSearchParams(params);
    fetchCompanies(params);
  };

  const handleRefresh = () => {
    fetchCompanies(searchParams);
  };

  const handleCreate = () => {
    setEditingCompany(null);
    setShowForm(true);
  };

  const handleEdit = (company: Company) => {
    setEditingCompany(company);
    setShowForm(true);
    setShowDetail(false);
  };

  const handleView = (company: Company) => {
    setSelectedCompany(company);
    setShowDetail(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('この法人を削除してもよろしいですか？')) {
      const success = await deleteCompany(id);
      if (success) {
        fetchCompanies(searchParams);
      }
    }
  };

  const handleFormSubmit = async (data: CreateCompanyDto) => {
    let success;
    if (editingCompany) {
      success = await updateCompany(editingCompany.id, data);
    } else {
      success = await createCompany(data);
    }

    if (success) {
      setShowForm(false);
      setEditingCompany(null);
      fetchCompanies(searchParams);
    }
  };

  const handleDetailEdit = () => {
    if (selectedCompany) {
      setEditingCompany(selectedCompany);
      setShowDetail(false);
      setShowForm(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">法人管理</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleRefresh} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              更新
            </Button>
            <Button onClick={handleCreate}>
              <Plus className="h-4 w-4 mr-2" />
              新規登録
            </Button>
          </div>
        </div>

        <CompanySearchBar onSearch={handleSearch} />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {loading && companies.length === 0 ? (
        <div className="flex justify-center items-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      ) : (
        <>
          <CompanyList
            companies={companies}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
          />

          {pagination.totalPages > 1 && (
            <div className="mt-4 flex justify-center items-center gap-4">
              <Button
                variant="outline"
                disabled={pagination.page === 1 || loading}
                onClick={() =>
                  fetchCompanies({
                    ...searchParams,
                    page: pagination.page - 1,
                  })
                }
              >
                前へ
              </Button>
              <span className="text-sm text-gray-600">
                {pagination.page} / {pagination.totalPages} ページ （全 {pagination.total} 件）
              </span>
              <Button
                variant="outline"
                disabled={pagination.page === pagination.totalPages || loading}
                onClick={() =>
                  fetchCompanies({
                    ...searchParams,
                    page: pagination.page + 1,
                  })
                }
              >
                次へ
              </Button>
            </div>
          )}
        </>
      )}

      <CompanyForm
        open={showForm}
        company={editingCompany}
        onClose={() => {
          setShowForm(false);
          setEditingCompany(null);
        }}
        onSubmit={handleFormSubmit}
        loading={loading}
      />

      <CompanyDetail
        open={showDetail}
        company={selectedCompany}
        onClose={() => {
          setShowDetail(false);
          setSelectedCompany(null);
        }}
        onEdit={handleDetailEdit}
      />
    </div>
  );
}
