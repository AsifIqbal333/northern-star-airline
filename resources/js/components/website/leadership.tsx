import { trans } from 'laravel-translator';
import { MapPin } from 'lucide-react';
import Heading from './heading';

export default function LeadershipTeam() {
    const leaders = [
        {
            name: trans('landing.team1Name'),
            title: trans('landing.team1Title'),
            location: trans('landing.team1Location'),
            image: '0053523ce186e0d3e8b5d43845fa3647.png',
        },
        {
            name: trans('landing.team2Name'),
            title: trans('landing.team2Title'),
            location: trans('landing.team2Location'),
            image: '1fd70cd12cb6126de8a585415c518355.jpeg',
        },
        {
            name: trans('landing.team3Name'),
            title: trans('landing.team3Title'),
            location: trans('landing.team3Location'),
            image: '42855b2a8d06e69925e4d210dd0a56e5.jpg',
        },
        {
            name: trans('landing.team4Name'),
            title: trans('landing.team4Title'),
            location: trans('landing.team4Location'),
            image: '9aef56f9ce0dab1f0c7a461bc7f767c3.jpeg',
        },
        {
            name: trans('landing.team5Name'),
            title: trans('landing.team5Title'),
            location: trans('landing.team5Location'),
            image: 'd59c99c80b12bc20de2eb805ec46ca0e.jpeg',
        },
        {
            name: trans('landing.team6Name'),
            title: trans('landing.team6Title'),
            location: trans('landing.team6Location'),
            image: '0ecb2f4afcab2988d1c1a78d82d751e1.jpeg',
        },
        {
            name: trans('landing.team7Name'),
            title: trans('landing.team7Title'),
            location: trans('landing.team7Location'),
            image: 'db8303f5271c6be0342b8631d20d9668.jpeg',
        },
        {
            name: trans('landing.team8Name'),
            title: trans('landing.team8Title'),
            location: trans('landing.team8Location'),
            image: '0k7yv2cqucr7h0t06p7bequk7v38qt.jpg',
        },
    ];
    return (
        <>
            <Heading heading={trans('landing.leadershipTitle')} description={trans('landing.leadershipDescription')} />
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {leaders.map((leader, index) => (
                    <div key={index} className={`overflow-hidden rounded-lg bg-[#1b1d41] shadow-lg`}>
                        <div className="p-4">
                            <div className="mb-3 aspect-square overflow-hidden rounded">
                                <div className="flex h-full w-full items-center justify-center bg-gray-300">
                                    <img
                                        src={`/images/leaderships/${leader.image}`}
                                        alt={`Portrait of ${leader.name}`}
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                            <h3 className="text-lg font-semibold text-white">{leader.name}</h3>
                            <p className="text-theme-gray-light/80 mt-1 text-sm">{leader.title}</p>
                            <div className="mt-3 flex items-center gap-1">
                                {/* <span className="mr-2 inline-block h-4 w-4 rounded-full bg-gray-300"></span> */}
                                <MapPin width={16} className="text-white" />
                                <span className="text-xs text-gray-300">{leader.location}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
