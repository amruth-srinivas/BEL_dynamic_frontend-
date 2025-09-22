
import { create } from 'zustand';
import useAuthStore from './auth-store';
import { message } from 'antd';
import axios from 'axios';

const useDynamicStore = create((set) => ({
  scheduleData: null,
  loading: false,
  error: null,
  pdcData: null,

  clearScheduleData: () => {
    set({ scheduleData: null, loading: false, error: null });
  },

  fetchPDCData: async () => {
    try {
      const response = await axios.get('http://172.18.100.67:9827/api/v1/scheduling/part-production-pdc');
      set({ pdcData: response.data });
      return response.data;
    } catch (error) {
      console.error('Error fetching PDC data:', error);
      set({ pdcData: null });
      throw error;
    }
  },


  

  fetchDynamicScheduleData: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get('http://172.18.100.67:9827/api/v1/dynamic-schedule/planned-vs-reschedule');
      
      // Debug: Log the raw API response
      console.log('=== RAW API RESPONSE ===');
      console.log('Full response data:', response.data);
      console.log('Production logs from API:', response.data.production_logs);
      console.log('Production logs count from API:', response.data.production_logs?.length || 0);
      console.log('=== END RAW API RESPONSE ===');
      
      set({ 
        scheduleData: response.data,
        loading: false,
        error: null
      });
      return response.data;
    } catch (error) {
      set({ 
        error: 'Failed to fetch schedule data', 
        loading: false,
        scheduleData: null
      });
      throw error;
    }
  },

  
  // Add this function to fetch orders
  // fetchAllOrders: async () => {
  //   try {
  //     const token = useAuthStore.getState().token;
  //     set({ isLoadingOrders: true });

  //     const response = await fetch('http://172.18.100.67:9827/planning/all_orders', {
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Accept': 'application/json'
  //       }
  //     });

  //     if (response.ok) {
  //       const data = await response.json();
  //       set({ allOrders: data, isLoadingOrders: false });
  //     }
  //   } catch (error) {
  //     console.error('Error fetching orders:', error);
  //     set({ isLoadingOrders: false });
  //   }
  // }
}));

export default useDynamicStore;