import dayjs from 'dayjs';

const generateMockData = (startDate, endDate) => {
  const data = [];
  let current = dayjs(startDate);
  const end = dayjs(endDate);
  let basePrice = 680;

  while (current.isBefore(end) || current.isSame(end)) {
    const fluctuation = (Math.random() - 0.5) * 10;
    basePrice += fluctuation;
    const open = basePrice + (Math.random() - 0.5) * 2;
    const close = basePrice + (Math.random() - 0.5) * 2;
    const high = Math.max(open, close) + Math.random() * 3;
    const low = Math.min(open, close) - Math.random() * 3;

    data.push({
      date: current.format('YYYY-MM-DD'),
      open: open.toFixed(2),
      close: close.toFixed(2),
      high: high.toFixed(2),
      low: low.toFixed(2),
      volume: Math.floor(Math.random() * 1000000) + 500000,
    });

    current = current.add(1, 'day');
  }
  return data;
};

export const fetchGoldPriceHistory = async (startDate, endDate) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = generateMockData(startDate, endDate);
      resolve({
        code: 200,
        data,
        message: 'success',
      });
    }, 500);
  });
};

export const fetchCurrentGoldPrice = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now = dayjs();
      const basePrice = 685 + (Math.random() - 0.5) * 5;
      resolve({
        code: 200,
        data: {
          price: basePrice.toFixed(2),
          change: ((Math.random() - 0.5) * 5).toFixed(2),
          changePercent: ((Math.random() - 0.5) * 2).toFixed(2),
          updateTime: now.format('YYYY-MM-DD HH:mm:ss'),
        },
        message: 'success',
      });
    }, 300);
  });
};
