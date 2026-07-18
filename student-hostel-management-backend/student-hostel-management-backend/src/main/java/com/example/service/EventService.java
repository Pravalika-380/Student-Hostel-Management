package com.example.service;

import com.example.dto.request.EventRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.EventResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface EventService {
    EventResponse createEvent(EventRequest request);
    EventResponse getEventById(Long id);
    Page<EventResponse> getAllEvents(Pageable pageable);
    Page<EventResponse> getUpcomingEvents(Pageable pageable);
    EventResponse updateEvent(Long id, EventRequest request);
    EventResponse cancelEvent(Long id);
    ApiResponse deleteEvent(Long id);
}