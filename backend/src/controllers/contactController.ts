import { Request, Response, NextFunction } from 'express';
import { ContactService } from '../services/ContactService';

const contactService = new ContactService();

/**
 * 担当者一覧を取得
 */
export const getContacts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;

    const { company_id, page, limit } = req.query;

    const result = await contactService.getContacts(userId, userRole, {
      companyId: company_id ? Number(company_id) : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    res.json({
      success: true,
      data: result.contacts.map((c) => c.toJSON()),
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 担当者詳細を取得
 */
export const getContactById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const contactId = Number(req.params.id);

    const contact = await contactService.getContactById(contactId, userId, userRole);

    res.json({
      success: true,
      data: contact.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 担当者を作成
 */
export const createContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;

    const contact = await contactService.createContact(req.body, userId, userRole);

    res.status(201).json({
      success: true,
      data: contact.toJSON(),
      message: 'Contact created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 担当者を更新
 */
export const updateContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const contactId = Number(req.params.id);

    const contact = await contactService.updateContact(contactId, req.body, userId, userRole);

    res.json({
      success: true,
      data: contact.toJSON(),
      message: 'Contact updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 担当者を削除
 */
export const deleteContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const contactId = Number(req.params.id);

    await contactService.deleteContact(contactId, userId, userRole);

    res.json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 法人の担当者一覧を取得
 */
export const getContactsByCompanyId = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const companyId = Number(req.params.companyId);

    const contacts = await contactService.getContactsByCompanyId(companyId, userId, userRole);

    res.json({
      success: true,
      data: contacts.map((c) => c.toJSON()),
    });
  } catch (error) {
    next(error);
  }
};
