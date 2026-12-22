const Show = require("../models/Show")

exports.addNewShow = async (req, res) => {
    const newShow = new Show(req.body)
    newShow.save()
    res.json(newShow)
}

exports.updateShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findById(showId)

    const { title, creator, premiere_year, end_year, seasons, genre, rating } = req.body

    if(title !== undefined) show.title = title
    if(creator !== undefined) show.creator = creator
    if(premiere_year !== undefined) show.premiere_year = premiere_year
    if(end_year !== undefined) show.end_year = end_year
    if(seasons !== undefined) show.seasons = seasons
    if(genre !== undefined) show.genre = genre
    if(rating !== undefined) show.rating = rating

    await show.save()
    res.json(show)
}

exports.deleteShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findByIdAndDelete(showId)

    // this 
    // res.json({message: "Show deleted", show})

    
    const existingShows = await Show.find()
    // or this, to delete
    const response = { message: "Show Deleted", deleteShow: show, existingShows: existingShows }
    res.json(response)
}

exports.getShowById = async (req, res) => {
    const show = await Show.findById(req.params.id)
    res.json(show)
}

exports.getShows = async (req, res) => {
    const { genre, rating, premiere_year } = req.query

    const requestQuery = {}
    if (genre !== undefined) requestQuery.genre = genre
    if (rating !== undefined) requestQuery.rating = { $gte: rating}
    if (premiere_year !== undefined) requestQuery.premiere_year = { $gte: premiere_year}

    const shows = await Show.find(requestQuery)
    res.json(shows)
}


// exports.getAllShows = async (req, res) => {
//     const { genre, rating, premiere_year } = req.query
//     const filter = {}

//     if (genre) filter.genre = genre
//     if (rating) filter.rating = { $gt: rating }
//     if (premiere_year) filter.premiere_year = { $gt: premiere_year }

//     const shows = await Show.find(filter)
//     res.json(shows)
// }