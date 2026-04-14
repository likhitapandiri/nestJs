import { Injectable, NotFoundException } from '@nestjs/common';
import { Episode } from './dto/Episode';
import { CreateEpisodeDto } from './dto/CreateEpisodeDto';

//This is where real logic goes (DB later)
@Injectable()
export class EpisodesService {
  private episodes: Episode[] = [];

  create(data: CreateEpisodeDto): Episode {
    const newEpisode: Episode = {
      id: Date.now(),
      title:data.title,
      description:data.description

    };
    this.episodes.push(newEpisode);
    return newEpisode;
  }

  findAll(): Episode[] {
    return this.episodes;
  }

  find(id:string):Episode{
    const episode = this.episodes.find(e=>e.id === Number(id));
    if(!episode){
      throw new NotFoundException('Episode not found');
    }
    return episode;
  }
}

//any basically means:“TypeScript, stop checking this.I don’t care.”
// So when you return any:
// No type safety ❌
// No autocomplete ❌
// Bugs can sneak in ❌
// This defeats the whole purpose of using TypeScript.