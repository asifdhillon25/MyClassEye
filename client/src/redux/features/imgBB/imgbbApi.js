import { apiSlice } from "../../api/apiSlice";

// Backend endpoint
const SERVER_UPLOAD_URL = "/upload/imgbb";

export const imgbbApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    // ✅ Upload image via backend proxy
    uploadImage: builder.mutation({
      // frontend must provide already encoded base64 string or image URL
      query: (image) => {
        if (!image) throw new Error("No image provided to upload");

        return {
          url: SERVER_UPLOAD_URL,
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: { image }, // just send what frontend gives
        };
      },
    }),

  }),
});

export const { useUploadImageMutation } = imgbbApi;
