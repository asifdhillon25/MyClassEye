import { apiSlice } from "../../api/apiSlice";

export const studentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    // ✅ GET all students
    getStudents: builder.query({
      query: () => "/students",
      providesTags: ["Students"],
    }),

    // ✅ GET single student
    getStudentById: builder.query({
      query: (id) => `/students/${id}`,
      providesTags: ["Students"],
    }),

    // ✅ ADD student
    addStudent: builder.mutation({
      query: (studentData) => ({
        url: "/students",
        method: "POST",
        body: studentData,
      }),
      invalidatesTags: ["Students"],
    }),

    // ✅ UPDATE student
    updateStudent: builder.mutation({
      query: ({ id, data }) => ({
        url: `/students/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Students"],
    }),

    // ✅ DELETE student
    deleteStudent: builder.mutation({
      query: (id) => ({
        url: `/students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Students"],
    }),

  }),
});

export const {
  useGetStudentsQuery,
  useGetStudentByIdQuery,
  useAddStudentMutation,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
} = studentApi;
