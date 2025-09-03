import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "../Api/axios";
import { toast } from "react-hot-toast";
const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      loading: false,
      error: null,
      otpData: null,
      tempUser: null,
      allUsers: [],
      // Signup Flow
      initiateSignup: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post(
            "/auth/signup/initiate",
            {
              email: data.email,
              firstName: data.firstName,
              lastName: data.lastName,
              phoneNumber: data.phone,
              password: data.password,
            },
            {
              _retryCount: data._retryCount || 0,
            }
          );
          console.log("Initiate Signup Response:", response.data, data);
          set({
            otpData: {
              phone: data.phone,
              email: data.email,
              firstName: data.firstName,
              lastName: data.lastName,
              password: data.password,
              purpose: "signup",
            },
            loading: false,
          });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "Signup initiation failed",
            loading: false,
          });
          throw error;
        }
      },

      verifySignup: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/signup/verify", {
            phoneNumber: data.phoneNumber,
            otp: data.otp,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            password: data.password,
          });
          console.log("Verify Signup Response:", response);

          set({
            user: {
              _id: response.data.id,
              firstName: response.data.firstName,
              lastName: response.data.lastName,
              email: response.data.email,
              role: response.data.role,
              phoneNumber: response.data.phone,
              accessToken: response.data.accessToken,
              refreshToken: response.data.refreshToken,
            },
            loading: false,
            tempUser: null,
            otpData: null,
          });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "OTP verification failed",
            loading: false,
          });
          throw error;
        }
      },

      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/login", credentials, {
            _retryCount: credentials._retryCount || 0,
          });
          const responseData = response.data?.data || response.data;

          if (responseData.twoFactorEnabled) {
            // Store temporary user data and indicate 2FA is required
            set({
              tempUser: {
                userId: responseData.userId,
                email: responseData.email,
                twoFactorEnabled: true,
              },
              loading: false,
            });
            return { requiresTwoFactorAuth: true };
          } else if (responseData.requiresPinVerification) {
            set({
              tempUser: {
                userId: responseData.id || responseData.userId,
                accessToken: responseData.accessToken,
                refreshToken: responseData.refreshToken,
              },
              loading: false,
            });
            return { requiresPinVerification: true };
          } else {
            // Regular login success
            set({
              user: {
                _id: responseData.id,
                firstName: responseData.firstName,
                lastName: responseData.lastName,
                email: responseData.email,
                phoneNumber: responseData.phone,
                role: responseData.role,
                twoFactorEnabled: responseData.twoFactorEnabled || false,
              },
              accessToken: responseData.accessToken,
              refreshToken: responseData.refreshToken,
              loading: false,
            });

            if (credentials.rememberMe) {
              localStorage.setItem("accessToken", responseData.accessToken);
              localStorage.setItem("refreshToken", responseData.refreshToken);
            }
            return responseData;
          }
        } catch (error) {
          let errorMessage = "Login failed";
          if (error.response) {
            switch (error.response.status) {
              case 400:
                errorMessage =
                  error.response.data?.message || "Invalid email or password";
                break;
              case 401:
                errorMessage = "Authentication failed";
                break;
              case 403:
                errorMessage = "Account suspended. Please contact support.";
                break;
              case 404:
                errorMessage = "User not found";
                break;
              default:
                errorMessage = error.response.data?.message || "Login failed";
            }
          } else if (error.request) {
            errorMessage = "No response from server";
          }

          set({
            error: errorMessage,
            loading: false,
          });
          throw new Error(errorMessage);
        }
      },

      logout: async () => {
        set({ loading: true, error: null });
        try {
          const { refreshToken } = get();
          await axios.post(
            "/auth/logout",
            {},
            {
              headers: {
                Authorization: `Bearer ${refreshToken}`,
              },
            }
          );

          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            loading: false,
            otpData: null,
            tempUser: null,
          });
        } catch (error) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            loading: false,
            otpData: null,
            tempUser: null,
          });
          throw error;
        }
      },

      requestPasswordReset: async (email) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/password/reset/request", {
            email,
          });
          set({
            otpData: {
              email,
              purpose: "password_reset",
            },
            loading: false,
          });
          return response.data;
        } catch (error) {
          set({
            error:
              error.response?.data?.message || "Password reset request failed",
            loading: false,
          });
          throw error;
        }
      },

      verifyPasswordResetOtp: async (email, otp) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/password/reset/verify", {
            email,
            otp,
          });
          set({ loading: false });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "OTP verification failed",
            loading: false,
          });
          throw error;
        }
      },
      verifyTwoFactorAuth: async (otp) => {
        set({ loading: true, error: null });
        try {
          const { tempUser } = get();
          if (!tempUser)
            throw new Error("No user data found for 2FA verification");

          const response = await axios.post("/auth/verify-2fa", {
            userId: tempUser.userId,
            email: tempUser.email,
            otp,
          });

          // Complete the login process after successful 2FA verification
          set({
            user: {
              _id: response.data.id,
              firstName: response.data.firstName,
              lastName: response.data.lastName,
              email: response.data.email,
              phoneNumber: response.data.phone,
              role: response.data.role,
              twoFactorEnabled: true,
            },
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
            loading: false,
            tempUser: null,
          });

          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "2FA verification failed",
            loading: false,
          });
          throw error;
        }
      },

      resetPassword: async (email, otp, newPassword) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/password/reset/complete", {
            email,
            otp,
            newPassword,
          });
          set({
            loading: false,
            tempUser: null,
            otpData: null,
          });
          toast.success("Password reset successful. You can now log in.");
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "Password reset failed",
            loading: false,
          });
          throw error;
        }
      },

      updatePassword: async (oldPassword, newPassword, email) => {
        set({ loading: true, error: null });
        try {   
          const response = await axios.put(
            "/auth/password/update",
            {
              oldPassword,
              newPassword,
              email,
            },
           
          );
          set({ loading: false });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "Password update failed",
            loading: false,
          });
          throw error;
        }
      },
      refreshAccessToken: async () => {
        const { refreshToken } = get();
        try {
          const response = await axios.post(
            "/auth/refreshtoken",
            {},
            {
              headers: {
                Authorization: `Bearer ${refreshToken}`,
              },
            }
          );

          const newAccessToken = response.data.accessToken;

          set({ accessToken: newAccessToken });

          localStorage.setItem("accessToken", newAccessToken);
          return newAccessToken;
        } catch (error) {
          // Refresh failed — logout
          get().logout();
          throw error;
        }
      },

      //delete user
      //update user role
      // router.delete("/deleteuser/:id",protectRoute,adminRoute,deleteUser);
      // router.put("/updateuserrole/:id",protectRoute,adminRoute,updateUserRole);
      deleteUser: async (userId) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.delete(`/auth/deleteuser/${userId}`);
          set({ loading: false });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "User deletion failed",
            loading: false,
          });
          throw error;
        }
      },
      updateUserRole: async (userId, role) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.put(`/auth/updateuserrole/${userId}`, {
            role,
          });
          toast.success(`User role updated successfully to ${role}`);
          set({ loading: false });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "User role update failed",
            loading: false,
          });
          throw error;
        }
      },
      getAllUsers: async () => {
        set({ loading: true, error: null });
        try {
          const response = await axios.get("/auth/getallusers");
          set({
            loading: false,
            allUsers: response.data.data || response.data,
          });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "User role update failed",
            loading: false,
          });
          throw error;
        }
      },

      // Profile Management
      updateProfile: async (profileData) => {
        set({ loading: true, error: null });
        try {
          const { accessToken } = get();
          const response = await axios.put("/auth/profile", profileData, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });

          set((state) => ({
            user: {
              ...state.user,
              ...response.data.data,
            },
            loading: false,
          }));

          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "Profile update failed",
            loading: false,
          });
          throw error;
        }
      },

      // OTP Management
      resendOtp: async () => {
        set({ loading: true, error: null });
        try {
          const { otpData } = get();
          if (!otpData) throw new Error("No OTP data found");

          let endpoint, payload;
          switch (otpData.purpose) {
            case "signup":
              endpoint = "/auth/signup/resend-otp";
              payload = { phoneNumber: otpData.phone, otpId: otpData.otpId };
              break;
            case "login":
              endpoint = "/api/auth/login/otp/initiate";
              payload = { phoneNumber: otpData.phone };
              break;
            case "password_reset":
              endpoint = "/api/auth/password/reset/request";
              payload = { phoneNumber: otpData.phone };
              break;
            default:
              throw new Error("Unknown OTP purpose");
          }

          const response = await axios.post(endpoint, payload);

          set({
            otpData: {
              ...otpData,
              otpId: response.data.data.otpId,
              expiresAt: new Date(Date.now() + 5 * 60 * 1000),
            },
            loading: false,
          });
          return response.data;
        } catch (error) {
          set({
            error: error.response?.data?.message || "Failed to resend OTP",
            loading: false,
          });
          throw error;
        }
      },
      enableTwoFactorAuthentication: async (enable) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post("/auth/twofactor", { enable });
          set({
            user: {
              ...get().user,
              twoFactorEnabled: enable,
            },
            loading: false,
          });
          return response.data;
        } catch (error) {
          set({
            error:
              error.response?.data?.message || "Failed to update 2FA status",
            loading: false,
          });
          throw error;
        }
      },

      // Utility Functions
      clearError: () => set({ error: null }),
      resetAuthState: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          loading: false,
          error: null,
          otpData: null,
          tempUser: null,
        });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
      version: 1,
      migrate: (persistedState, version) => {
        if (version === 0) return persistedState;
        return persistedState;
      },
    }
  )
);

// Configure axios instance to avoid rate limiting
axios.defaults.retry = 3;
axios.defaults.retryDelay = 1000;

axios.interceptors.response.use(undefined, (err) => {
  const config = err.config;

  // If config doesn't exist or retry option is not set, reject
  if (!config || !config.retry) {
    return Promise.reject(err);
  }

  // Set variable for keeping track of retry count
  config.__retryCount = config.__retryCount || 0;

  // Check if we've maxed out the total number of retries
  if (config.__retryCount >= config.retry) {
    return Promise.reject(err);
  }

  // Increase the retry count
  config.__retryCount += 1;

  // Create new promise to handle exponential backoff
  const backoff = new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, config.retryDelay || 1);
  });

  // Return the promise in which recalls axios to retry the request
  return backoff.then(() => {
    return axios(config);
  });
});

// Axios interceptor for token refresh
let refreshPromise = null;

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = useAuthStore
            .getState()
            .refreshAccessToken()
            .finally(() => {
              refreshPromise = null;
            });
        }

        await refreshPromise;

        const { accessToken } = useAuthStore.getState();
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return axios(originalRequest);
      } catch (refreshError) {
        // Already handled in refreshAccessToken
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

axios.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // Add timestamp to avoid caching
    if (config.method === "get") {
      config.params = { ...config.params, _t: Date.now() };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default useAuthStore;
