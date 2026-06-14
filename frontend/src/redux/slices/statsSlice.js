/**
 * @module slices/stats
 * @description Statistics Redux slice for dashboard analytics data. Fetches aggregated severity counts, trend data, and top vendors/products.
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as statsService from '../../services/statsService.js';



export const fetchAllStats = createAsyncThunk(
  'stats/fetchAllStats',
  async (_, { rejectWithValue }) => {
    try {
      const [
        totalRes,
        highRes,
        lowRes,
        networkRes,
        sqlRes,
        averageRes,
        highestRes,
      ] = await Promise.all([
        statsService.getTotalVulnerabilities(),
        statsService.getHighSeverityCount(),
        statsService.getLowSeverityCount(),
        statsService.getNetworkVulnerabilityCount(),
        statsService.getSqlInjectionCount(),
        statsService.getAverageScore(),
        statsService.getHighestScore(),
      ]);

      return {
        total: totalRes.data?.total ?? totalRes.data?.count ?? 0,
        highSeverity: highRes.data?.count ?? highRes.data?.total ?? 0,
        lowSeverity: lowRes.data?.count ?? lowRes.data?.total ?? 0,
        networkCount: networkRes.data?.count ?? networkRes.data?.total ?? 0,
        sqlInjectionCount: sqlRes.data?.count ?? sqlRes.data?.total ?? 0,
        averageScore: averageRes.data?.averageScore ?? averageRes.data?.score ?? 0,
        highestScore: highestRes.data?.score ?? highestRes.data?.highest ?? 0,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch stats'
      );
    }
  }
);

export const fetchCweStats = createAsyncThunk(
  'stats/fetchCweStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await statsService.getCweCount();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch CWE stats'
      );
    }
  }
);

export const fetchVendorStats = createAsyncThunk(
  'stats/fetchVendorStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await statsService.getVendorCount();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch vendor stats'
      );
    }
  }
);

export const fetchProductStats = createAsyncThunk(
  'stats/fetchProductStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await statsService.getProductCount();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch product stats'
      );
    }
  }
);



const initialState = {
  total: 0,
  highSeverity: 0,
  lowSeverity: 0,
  networkCount: 0,
  sqlInjectionCount: 0,
  cweData: [],
  vendorData: [],
  productData: [],
  averageScore: 0,
  highestScore: 0,
  isLoading: false,
  error: null,
  lastFetched: null,
  dataReady: false,
};

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    clearStats(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    
    builder
      .addCase(fetchAllStats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.total = action.payload.total;
        state.highSeverity = action.payload.highSeverity;
        state.lowSeverity = action.payload.lowSeverity;
        state.networkCount = action.payload.networkCount;
        state.sqlInjectionCount = action.payload.sqlInjectionCount;
        state.averageScore = action.payload.averageScore;
        state.highestScore = action.payload.highestScore;
        state.lastFetched = Date.now();
        state.dataReady = true;
      })
      .addCase(fetchAllStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    
    builder
      .addCase(fetchCweStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCweStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cweData = action.payload.data || action.payload;
        state.dataReady = true;
      })
      .addCase(fetchCweStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    
    builder
      .addCase(fetchVendorStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchVendorStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vendorData = action.payload.data || action.payload;
        state.dataReady = true;
      })
      .addCase(fetchVendorStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    
    builder
      .addCase(fetchProductStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProductStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productData = action.payload.data || action.payload;
        state.dataReady = true;
      })
      .addCase(fetchProductStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});


export const { clearStats } = statsSlice.actions;


export const selectStatsTotal = (state) => state.stats.total;
export const selectHighSeverity = (state) => state.stats.highSeverity;
export const selectLowSeverity = (state) => state.stats.lowSeverity;
export const selectNetworkCount = (state) => state.stats.networkCount;
export const selectSqlInjectionCount = (state) => state.stats.sqlInjectionCount;
export const selectCweData = (state) => state.stats.cweData;
export const selectVendorData = (state) => state.stats.vendorData;
export const selectProductData = (state) => state.stats.productData;
export const selectAverageScore = (state) => state.stats.averageScore;
export const selectHighestScore = (state) => state.stats.highestScore;
export const selectStatsLoading = (state) => state.stats.isLoading;
export const selectStatsError = (state) => state.stats.error;
export const selectStatsLastFetched = (state) => state.stats.lastFetched;

export default statsSlice.reducer;
