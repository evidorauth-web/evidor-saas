import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  switch (req.method) {
    case 'POST':
      const subscription = await prisma.subscription.create({
        data: {
          userId: session.user.id,
          stripeSubscriptionId: req.body.subscriptionId,
          status: req.body.status,
        },
      });
      return res.status(201).json(subscription);
    default:
      return res.status(405).end();
  }
};