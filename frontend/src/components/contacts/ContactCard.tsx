import { Contact } from '@crm/shared';
import { Button } from '../ui/button';
import { Mail, Phone, Star, Edit, Trash2 } from 'lucide-react';

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

export function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold">
              {contact.last_name} {contact.first_name}
            </h3>
            {contact.is_primary && (
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" title="主要担当者" />
            )}
          </div>
          {(contact.last_name_kana || contact.first_name_kana) && (
            <p className="text-sm text-gray-500">
              {contact.last_name_kana} {contact.first_name_kana}
            </p>
          )}
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(contact)} title="編集">
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(contact.id)}
            title="削除"
          >
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        {contact.title && (
          <div>
            <span className="text-gray-500">役職:</span>
            <span className="ml-2 font-medium">{contact.title}</span>
          </div>
        )}
        {contact.department && (
          <div>
            <span className="text-gray-500">部署:</span>
            <span className="ml-2 font-medium">{contact.department}</span>
          </div>
        )}
        {contact.email && (
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-gray-500" />
            <a
              href={`mailto:${contact.email}`}
              className="text-blue-600 hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              {contact.email}
            </a>
          </div>
        )}
        {(contact.phone || contact.mobile) && (
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-gray-500" />
            <div>
              {contact.phone && <div>{contact.phone}</div>}
              {contact.mobile && (
                <div className="text-gray-600">
                  {contact.mobile}
                  {contact.phone && <span className="text-xs ml-1">(携帯)</span>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {contact.notes && (
        <div className="mt-3 pt-3 border-t">
          <p className="text-xs text-gray-600 line-clamp-2">{contact.notes}</p>
        </div>
      )}
    </div>
  );
}
