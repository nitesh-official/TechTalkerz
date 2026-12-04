// import { React, useEffect } from "react"
// import { useForm } from "react-hook-form"
// import { RxCross2 } from "react-icons/rx"
// import ReactStars from "react-rating-stars-component";
// import { useSelector } from "react-redux"
// // import { render } from "react-dom";

// import { createRating } from "../../../services/operations/courseDetailsAPI"
// import IconBtn from "../../common/IconBtn"

// export default function CourseReviewModal({ setReviewModal }) {
//   const { user } = useSelector((state) => state.profile)
//   const { token } = useSelector((state) => state.auth)
//   const { courseEntireData } = useSelector((state) => state.viewCourse)

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     formState: { errors },
//   } = useForm()

//   useEffect(() => {
//     setValue("courseExperience", "")
//     setValue("courseRating", 0)
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [])

//   const ratingChanged = (newRating) => {
//     console.log(newRating)
//     setValue("courseRating", newRating)
//   }

//   const onSubmit = async (data) => {
//     await createRating(
//       {
//         courseId: courseEntireData._id,
//         rating: data.courseRating,
//         review: data.courseExperience,
//       },
//       token
//     )
//     setReviewModal(false)
//   }

//   return (
//     <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">
//       <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">
//         {/* Modal Header */}
//         <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
//           <p className="text-xl font-semibold text-richblack-5">Add Review</p>
//           <button onClick={() => setReviewModal(false)}>
//             <RxCross2 className="text-2xl text-richblack-5" />
//           </button>
//         </div>
//         {/* Modal Body */}
//         <div className="p-6">
//           <div className="flex items-center justify-center gap-x-4">
//             <img
//               src={user?.image}
//               alt={user?.firstName + "profile"}
//               className="aspect-square w-[50px] rounded-full object-cover"
//             />
//             <div className="">
//               <p className="font-semibold text-richblack-5">
//                 {user?.firstName} {user?.lastName}
//               </p>
//               <p className="text-sm text-richblack-5">Posting Publicly</p>
//             </div>
//           </div>
//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="mt-6 flex flex-col items-center"
//           >
//             <ReactStars
//               count={5}
//               onChange={ratingChanged}
//               size={24}
//               color='#838894'
//               activeColor="#ffd700"
//             />
//             <div className="flex w-11/12 flex-col space-y-2">
//               <label
//                 className="text-sm text-richblack-5"
//                 htmlFor="courseExperience"
//               >
//                 Add Your Experience <sup className="text-pink-200">*</sup>
//               </label>
//               <textarea
//                 id="courseExperience"
//                 placeholder="Add Your Experience"
//                 {...register("courseExperience", { required: true })}
//                 className="form-style resize-x-none min-h-[130px] w-full"
//               />
//               {errors.courseExperience && (
//                 <span className="ml-2 text-xs tracking-wide text-pink-200">
//                   Please Add Your Experience
//                 </span>
//               )}
//             </div>
//             <div className="mt-6 flex w-11/12 justify-end gap-x-2">
//               <button
//                 onClick={() => setReviewModal(false)}
//                 className={`flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-richblack-900`}
//               >
//                 Cancel
//               </button>
//               <IconBtn text="Save" />
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { RxCross2 } from "react-icons/rx"
import { FaStar, FaRegStar } from "react-icons/fa"
import { useSelector } from "react-redux"

import { createRating } from "../../../services/operations/courseDetailsAPI"
import IconBtn from "../../common/IconBtn"

export default function CourseReviewModal({ setReviewModal }) {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const { courseEntireData } = useSelector((state) => state.viewCourse)

  const [hoverRating, setHoverRating] = useState(0)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      courseExperience: "",
      courseRating: 0,
    },
  })

  const currentRating = watch("courseRating")

  useEffect(() => {
    register("courseRating", {
      required: true,
      min: { value: 1, message: "Please select at least 1 star" },
    })
  }, [register])

  const handleRatingClick = (ratingValue) => {
    setValue("courseRating", ratingValue, { shouldValidate: true })
  }

  const onSubmit = async (data) => {
    await createRating(
      {
        courseId: courseEntireData._id,
        rating: data.courseRating,
        review: data.courseExperience,
      },
      token
    )
    setReviewModal(false)
  }

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">
      <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">
        {/* Modal Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
          <p className="text-xl font-semibold text-richblack-5">Add Review</p>
          <button
            type="button"
            onClick={() => setReviewModal(false)}
            aria-label="Close modal"
          >
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="flex items-center justify-center gap-x-4">
            <img
              src={user?.image}
              alt={user?.firstName + " profile"}
              className="aspect-square w-[50px] rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-richblack-5">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-sm text-richblack-5">Posting Publicly</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 flex flex-col items-center"
          >
            {/* Custom Star Rating */}
            <div className="mb-4 flex flex-col items-center">
              <div
                className="flex items-center gap-x-2"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const isFilled = starValue <= (hoverRating || currentRating)
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => handleRatingClick(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                      className="cursor-pointer text-2xl transition-transform hover:scale-110 focus:outline-none"
                    >
                      {isFilled ? (
                        <FaStar className="text-[#ffd700]" />
                      ) : (
                        <FaRegStar className="text-[#838894]" />
                      )}
                    </button>
                  )
                })}
              </div>

              {errors.courseRating && (
                <span className="mt-1 text-xs tracking-wide text-pink-200">
                  {errors.courseRating.message || "Please select a rating"}
                </span>
              )}
            </div>

            <div className="flex w-11/12 flex-col space-y-2">
              <label
                className="text-sm text-richblack-5"
                htmlFor="courseExperience"
              >
                Add Your Experience <sup className="text-pink-200">*</sup>
              </label>
              <textarea
                id="courseExperience"
                placeholder="Add Your Experience"
                {...register("courseExperience", { required: true })}
                className="form-style min-h-[130px] w-full resize-x-none"
              />
              {errors.courseExperience && (
                <span className="ml-2 text-xs tracking-wide text-pink-200">
                  Please Add Your Experience
                </span>
              )}
            </div>

            <div className="mt-6 flex w-11/12 justify-end gap-x-2">
              <button
                type="button"
                onClick={() => setReviewModal(false)}
                className="flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 px-[20px] py-[8px] font-semibold text-richblack-900"
              >
                Cancel
              </button>
              <IconBtn text="Save" />
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
