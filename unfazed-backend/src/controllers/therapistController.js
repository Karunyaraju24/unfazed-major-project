const Therapist = require("../models/Therapist");


// GET MY PROFILE
const getMyProfile = async (req, res) => {

  try {

    const therapist =
      await Therapist.findById(
        req.therapistId
      )
      .select("-password_hash");


    if (!therapist) {

      return res.status(404).json({
        message:"Therapist not found"
      });

    }


    res.json({
      therapist
    });


  } catch(error) {

    console.log(error);

    res.status(500).json({
      message:"Failed to get profile",
      error:error.message
    });

  }

};




// UPDATE PROFILE
const updateMyProfile = async(req,res)=>{

try{


const therapist =
await Therapist.findById(
  req.therapistId
);



if(!therapist){

return res.status(404).json({
message:"Therapist not found"
});

}



const {
name,
bio,
specializations,
languages
}=req.body;



if(name !== undefined)
therapist.name=name;


if(bio !== undefined)
therapist.bio=bio;


if(specializations !== undefined)
therapist.specializations=specializations;


if(languages !== undefined)
therapist.languages=languages;



await therapist.save();



res.json({

message:"Profile updated successfully",

therapist

});



}catch(error){

console.log(error);

res.status(500).json({

message:"Update failed",

error:error.message

});

}

};






// PUBLIC PROFILE BY SLUG
const getTherapistBySlug = async(req,res)=>{

try{


const therapist =
await Therapist.findOne({

slug:req.params.slug

})
.select("-password_hash");



if(!therapist){

return res.status(404).json({

message:"Therapist not found"

});

}




res.json({

therapist

});



}catch(error){

console.log(error);


res.status(500).json({

message:"Failed to get therapist",

error:error.message

});


}

};







// GET ALL THERAPISTS
const getTherapists = async(req,res)=>{

try{


const {
search,
specialization,
language
}=req.query;



const filter={};



if(search){

filter.name={

$regex:search,

$options:"i"

};

}



if(specialization){

filter.specializations={

$regex:specialization,

$options:"i"

};

}



if(language){

filter.languages={

$regex:language,

$options:"i"

};

}



const therapists =
await Therapist.find(filter)
.select("-password_hash")
.sort({
createdAt:-1
});



res.json({

count:therapists.length,

therapists

});



}catch(error){

console.log(error);


res.status(500).json({

message:"Failed to get therapists",

error:error.message

});


}

};







// ADD AVAILABILITY
const addAvailability = async(req,res)=>{

try{


const {
date,
times
}=req.body;



if(
!date ||
!Array.isArray(times) ||
times.length===0
){

return res.status(400).json({

message:"Date and times required"

});

}



const therapist =
await Therapist.findById(
req.therapistId
);



if(!therapist){

return res.status(404).json({

message:"Therapist not found"

});

}




const existing =
therapist.availability.find(
item=>item.date===date
);



if(existing){

existing.times=[

...new Set([

...existing.times,

...times

])

];


}
else{


therapist.availability.push({

date,

times

});


}



await therapist.save();



res.json({

message:"Availability added successfully",

availability:
therapist.availability

});



}catch(error){

console.log(error);


res.status(500).json({

message:"Failed to add availability",

error:error.message

});

}

};







// GET MY AVAILABILITY
const getMyAvailability = async(req,res)=>{


try{


const therapist =
await Therapist.findById(
req.therapistId
)
.select("availability");



res.json({

availability:
therapist.availability || []

});



}catch(error){


res.status(500).json({

message:"Failed to load availability",

error:error.message

});


}

};








// GET PUBLIC AVAILABILITY
const getPublicAvailability = async(req,res)=>{

try{


const therapist =
await Therapist.findById(
req.params.therapistId
)
.select("availability");



if(!therapist){

return res.status(404).json({

message:"Therapist not found"

});

}



res.json({

availability:
therapist.availability || []

});



}catch(error){


console.log(error);


res.status(500).json({

message:"Failed to get availability",

error:error.message

});


}

};







// REMOVE AVAILABILITY
const removeAvailability = async(req,res)=>{

try{


const {
date,
time
}=req.body;



const therapist =
await Therapist.findById(
req.therapistId
);



if(!therapist){

return res.status(404).json({

message:"Therapist not found"

});

}



const item =
therapist.availability.find(
x=>x.date===date
);



if(item){

item.times =
item.times.filter(
t=>t!==time
);

}



await therapist.save();



res.json({

message:"Availability removed",

availability:
therapist.availability

});



}catch(error){


res.status(500).json({

message:"Remove failed",

error:error.message

});


}

};








module.exports={

getMyProfile,

updateMyProfile,

getTherapistBySlug,

getTherapists,

addAvailability,

getMyAvailability,

getPublicAvailability,

removeAvailability

};