const Tag = require("../models/Tags");

// Creating Tag Handler Funtion
exports.createTag = async (req, res) => {
    try {
        //Fetch data from req body
        const { name, description } = req.body;

        //validation
        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        //Create Entry in Db
        const tagDetails = await Tag.create({
            name: name,
            description: description,
        });
        console.log(tagDetails);

        //return response:-
        return res.status(200).json({
            success: true,
            message: "Tag Created Successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

//getAllTags Handler function
exports.showAllTag = async (req, res) => {
    try {
        
        const allTags = await Tag.find({}, {
            name:true, description: true
        });

        // return tags in response
        return res.status(200).json({
            success:true,
            message: 'All Tags returned successfully',
            allTags
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        }); 
    }
}
