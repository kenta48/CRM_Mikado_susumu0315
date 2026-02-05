import { Request, Response, NextFunction } from 'express';
import { DashboardService } from '../services/DashboardService';

const dashboardService = new DashboardService();

/**
 * ダッシュボードサマリーを取得
 */
export const getSummary = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;

    const summary = await dashboardService.getSummary(userId, userRole);

    res.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 最近の活動ログを取得
 */
export const getRecentActivities = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const limit = parseInt(req.query.limit as string) || 10;

    const activities = await dashboardService.getRecentActivities(userId, userRole, limit);

    res.json({
      success: true,
      data: activities,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 自分のネクストアクションを取得
 */
export const getMyNextActions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const userRole = req.user!.role;
    const limit = parseInt(req.query.limit as string) || 10;

    const nextActions = await dashboardService.getMyNextActions(userId, userRole, limit);

    res.json({
      success: true,
      data: nextActions,
    });
  } catch (error) {
    next(error);
  }
};
