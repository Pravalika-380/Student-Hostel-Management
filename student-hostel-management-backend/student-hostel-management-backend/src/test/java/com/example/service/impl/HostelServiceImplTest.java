package com.example.service.impl;

import com.example.dto.request.HostelRequest;
import com.example.dto.response.HostelResponse;
import com.example.entity.Hostel;
import com.example.repository.HostelRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class HostelServiceImplTest {

    @Test
    void createHostelShouldPersistAndReturnResponse() {
        HostelRepository repository = mock(HostelRepository.class);
        HostelServiceImpl service = new HostelServiceImpl(repository);

        HostelRequest request = new HostelRequest();
        request.setName("Green Hostel");
        request.setAddress("Main Street");
        request.setCity("Hyderabad");
        request.setPhoneNumber("9999999999");
        request.setEmail("hostel@example.com");
        request.setDescription("Near campus");
        request.setHostelType("BOYS");
        request.setTotalRooms(50);
        request.setTotalBeds(100);
        request.setAvailableRooms(20);
        request.setAvailableBeds(40);
        request.setAmenities("WiFi, Laundry");
        request.setRules("No smoking");
        request.setContactPerson("Ravi");
        request.setContactNumber("9888888888");
        request.setIsActive(true);

        Hostel savedHostel = new Hostel();
        savedHostel.setId(1L);
        savedHostel.setName(request.getName());
        savedHostel.setAddress(request.getAddress());
        savedHostel.setCity(request.getCity());
        savedHostel.setPhoneNumber(request.getPhoneNumber());
        savedHostel.setEmail(request.getEmail());
        savedHostel.setDescription(request.getDescription());
        savedHostel.setHostelType(request.getHostelType());
        savedHostel.setTotalRooms(request.getTotalRooms());
        savedHostel.setTotalBeds(request.getTotalBeds());
        savedHostel.setAvailableRooms(request.getAvailableRooms());
        savedHostel.setAvailableBeds(request.getAvailableBeds());
        savedHostel.setAmenities(request.getAmenities());
        savedHostel.setRules(request.getRules());
        savedHostel.setContactPerson(request.getContactPerson());
        savedHostel.setContactNumber(request.getContactNumber());
        savedHostel.setActive(request.getIsActive());

        when(repository.save(any(Hostel.class))).thenReturn(savedHostel);

        HostelResponse response = service.createHostel(request);

        assertNotNull(response);
        assertEquals("Green Hostel", response.getName());
        assertEquals("BOYS", response.getHostelType());

        ArgumentCaptor<Hostel> captor = ArgumentCaptor.forClass(Hostel.class);
        verify(repository).save(captor.capture());
        assertEquals("Green Hostel", captor.getValue().getName());
    }
}
