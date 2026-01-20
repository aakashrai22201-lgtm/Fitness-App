export const exerciseOptions = {
  method: 'GET',
  headers: {
   'x-rapidapi-key': 'fb613040d0mshf36b5e181677e47p1e0f60jsn41a2979c0311',
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
  },
};

export const youtubeOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
    'X-RapidAPI-Key': 'f0021db587msh781fb1cbef39856p11c183jsn45521d5d1c85',
  },
};

export const fetchData = async (url, options) => {
  const res = await fetch(url, options);
  const data = await res.json();

  return data;
};
