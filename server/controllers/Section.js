const Section = require('../models/Section');
const Course = require('../models/Course');
const SubSection = require("../models/SubSection");

exports.createSection = async(req, res) => {

    try {
        
        //data Fetch 
        const {sectionName, courseId} = req.body;

        //data validation 
        if(!sectionName || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'All fields required'
            });
        }

        //create section
        const newSection = await Section.create({sectionName});

        // Add the new section to the course's content array
        const updatedCourse = await Course.findByIdAndUpdate(
        courseId,
        {
            $push: {
            courseContent: newSection._id,
            },
        },
        { new: true }
        )
        .populate({
            path: "courseContent",
            populate: {
            path: "subSection",
            },
        })
        .exec()

        // return response
        return res.status(200).json({
            success: true,
            message: 'Section Created Successfully',
            updatedCourse,
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to create section, please try again',
            error: error.message
        });
    }
}

exports.updateSection = async (req, res) => {
    try {

        //data input 
        const {sectionName, sectionId, courseId} = req.body;


        //data validation
        if(!sectionName || !sectionId || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'All fields required'
            });
        }

        //update data
        const section = await Section.findByIdAndUpdate(sectionId, {sectionName}, {new: true});

        console.log("Updated Section:", section);

        const course = await Course.findById(courseId)
        .populate({
            path: "courseContent",
            populate: {
            path: "subSection",
            },
        })
        .exec()
        console.log(course)

        //return response
        res.status(200).json({
        success: true,
        message: section,
        data: course,
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to create section, please try again',
            error: error.message
        });
    }
};

// Delete section
exports.deleteSection = async (req, res) => {
    try {
        
        //get Id - assuming that we are sending Id in params
        const { sectionId, courseId } = req.body

        //data validation
        if(!sectionId || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'Provide section Id and courseId'
            });
        }

        await Course.findByIdAndUpdate(courseId, {
            $pull: {
                courseContent: sectionId,
            },
            })
            const section = await Section.findById(sectionId)
            console.log(sectionId, courseId)
            if (!section) {
            return res.status(404).json({
                success: false,
                message: "Section not found",
            })
            }
            // Delete the associated subsections
            await SubSection.deleteMany({ _id: { $in: section.subSection } })

            await Section.findByIdAndDelete(sectionId)

            // find the updated course and return it
            const course = await Course.findById(courseId)
            .populate({
                path: "courseContent",
                populate: {
                path: "subSection",
                },
            })
            .exec()

            res.status(200).json({
            success: true,
            message: "Section deleted",
            data: course,
            })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to delete section, please try again',
            error: error.message
        });
    }
}