import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { CreateEpisodeDto } from './dto/CreateEpisodeDto';
import { EpisodesService } from './episodes.service';
import { ApiTestGuardGuard } from 'src/api-test-guard/api-test-guard.guard';

@Controller('episodes')
  @UseGuards(ApiTestGuardGuard)
export class EpisodesController {
  constructor(private readonly episodeService : EpisodesService){}
  //No new EpisodesService(), Nest injects it automatically ✅
  @Get()
  findAll() {
    return this.episodeService.findAll();
  }

  @Get('featured')
  //handlers
  findFeatured() {
    return 'Featured episodes';
  }

  @Post()
  create(@Body() body : CreateEpisodeDto) {
    return this.episodeService.create(body);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.episodeService.find(id);
  }

  
}
